const {onDocumentCreated,onDocumentUpdated}=require('firebase-functions/v2/firestore');
const {onCall,HttpsError}=require('firebase-functions/v2/https');
const {initializeApp}=require('firebase-admin/app');
const {getFirestore}=require('firebase-admin/firestore');
const {getMessaging}=require('firebase-admin/messaging');

initializeApp();
const db=getFirestore();

async function tokensFor(uid){
  const snap=await db.collection('users').doc(uid).collection('tokens').get();
  return snap.docs.map(d=>d.data().token).filter(Boolean);
}
async function sendToUsers(uids,{title,body,data={}}){
  const unique=[...new Set(uids.filter(Boolean))];
  for(const uid of unique){
    const tokens=await tokensFor(uid);
    if(!tokens.length)continue;
    const response=await getMessaging().sendEachForMulticast({
      tokens,
      notification:{title,body},
      data:Object.fromEntries(Object.entries(data).map(([k,v])=>[k,String(v)])),
      webpush:{notification:{icon:'/favicon.ico',badge:'/favicon.ico'},fcmOptions:{link:'https://glowing-bavarois-d5ec44.netlify.app/'} }
    });
    const stale=[];
    response.responses.forEach((r,i)=>{
      if(!r.success && ['messaging/registration-token-not-registered','messaging/invalid-registration-token'].includes(r.error?.code))stale.push(tokens[i]);
    });
    if(stale.length){const batch=db.batch();stale.forEach(t=>batch.delete(db.collection('users').doc(uid).collection('tokens').doc(t)));await batch.commit();}
  }
}


exports.createOrder=onCall(async request=>{
  if(!request.auth)throw new HttpsError('unauthenticated','Sign in before placing an order.');
  const uid=request.auth.uid;
  const input=request.data||{};
  if(!Array.isArray(input.items)||input.items.length<1||input.items.length>30)throw new HttpsError('invalid-argument','Your order must contain between 1 and 30 products.');
  const userSnap=await db.collection('users').doc(uid).get();
  if(!userSnap.exists || userSnap.data().role!=='buyer')throw new HttpsError('permission-denied','Only buyer accounts can place orders.');
  const items=[];
  for(const row of input.items){
    const productId=String(row.productId||'');
    const qty=Number(row.qty);
    if(!productId || !Number.isInteger(qty) || qty<1 || qty>100)throw new HttpsError('invalid-argument','An order item is invalid.');
    const productSnap=await db.collection('products').doc(productId).get();
    if(!productSnap.exists)throw new HttpsError('not-found','A product in your cart is no longer available.');
    const product=productSnap.data();
    if(product.active!==true || !product.sellerUid || product.sellerUid===uid)throw new HttpsError('failed-precondition','A product is unavailable for this order.');
    if(Number(product.qty??0)<qty)throw new HttpsError('failed-precondition',`Not enough stock is available for ${product.name||'one product'}.`);
    const sellerSnap=await db.collection('users').doc(product.sellerUid).get();
    if(!sellerSnap.exists || sellerSnap.data().role!=='seller')throw new HttpsError('failed-precondition','A product seller account is not valid.');
    items.push({productId,name:product.name,seller:product.seller,sellerUid:product.sellerUid,sellerPhone:product.phone||'',price:Number(product.price),qty});
  }
  const sellerUids=[...new Set(items.map(i=>i.sellerUid))];
  const total=items.reduce((sum,i)=>sum+i.price*i.qty,0);
  const ref=db.collection('orders').doc();
  const orderId='MC'+ref.id.slice(-8).toUpperCase();
  await ref.set({id:orderId,buyerUid:uid,name:String(input.name||userSnap.data().name||'Buyer').slice(0,100),phone:String(input.phone||'').slice(0,40),address:String(input.address||'').slice(0,300),payment:String(input.payment||'').slice(0,100),note:String(input.note||'').slice(0,500),status:'Request submitted',items,sellerUids,total,date:new Date().toISOString(),createdAt:require('firebase-admin/firestore').FieldValue.serverTimestamp()});
  return {orderId:ref.id,displayId:orderId,total};
});

exports.notifySellersOnNewOrder=onDocumentCreated('orders/{orderId}',async event=>{
  const order=event.data.data();
  const sellerUids=order.sellerUids||[];
  if(!sellerUids.length)return;
  const count=(order.items||[]).length;
  await sendToUsers(sellerUids,{
    title:'New MercadoShop order',
    body:`${order.name||'A buyer'} submitted an order request with ${count} item(s).`,
    data:{type:'new_order',orderId:event.params.orderId}
  });
});

exports.notifyBuyerOnOrderUpdate=onDocumentUpdated('orders/{orderId}',async event=>{
  const before=event.data.before.data();
  const after=event.data.after.data();
  if(!after.buyerUid || before.status===after.status)return;
  await sendToUsers([after.buyerUid],{
    title:'Your MercadoShop order was updated',
    body:`Order ${after.id||event.params.orderId}: ${after.status||'Status changed'}.`,
    data:{type:'order_update',orderId:event.params.orderId,status:after.status||''}
  });
});
