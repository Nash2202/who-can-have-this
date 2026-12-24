const test=require("node:test"),assert=require("node:assert"),fs=require("node:fs"),path=require("node:path");
// the food data lives in index.html, in the script marked "data"
const html=fs.readFileSync(path.join(__dirname,"../index.html"),"utf8"),src=html.match(/<script id="data">([\s\S]*?)<\/script>/)[1];
const{SOURCES,FOODS,XMAS,search}=new Function(src+";return{SOURCES,FOODS,XMAS,search}")();
const PETS=["dog","cat","hens","tortoise"],get=n=>FOODS.find(f=>f.name==n),each=fn=>{for(const f of FOODS)f.is.forEach((a,i)=>fn(f,a,i,f.name+" / "+PETS[i]))};
test("every food has an answer or an honest blank for all four animals",()=>each((f,a,i,at)=>{assert.equal(f.is.length,4,f.name);if(a)assert.ok("ysknx!".includes(a[0]),at)}));
test("a yes is never given without a source",()=>each((f,a,i,at)=>{if(a&&"ysk".includes(a[0]))assert.ok(a[2],at)}));
test("every no says why",()=>each((f,a,i,at)=>{if(a&&"n!".includes(a[0]))assert.ok(a[1],at)}));
test("every source used exists and has a link",()=>{each((f,a,i,at)=>{for(const s of(a?.[2]||"").split(",").filter(Boolean))assert.ok(SOURCES[s],at+" "+s)});for(const[n,u]of Object.values(SOURCES))assert.match(u,/^https:\/\//,n)});
test("hens only get a plain yes for things growing in the garden",()=>each((f,a,i,at)=>{if(i==2&&a&&"ys".includes(a[0]))assert.equal(f.group,"Garden",at);if(i!=2)assert.notEqual(a?.[0],"k",at)}));
test("the ones that kill are never softened by accident",()=>{
  const dogCat=["Grapes","Raisins, sultanas and currants","Onion","Garlic","Leeks and chives","Chocolate","Alcohol","Avocado","Nuts, macadamia","Sugar-free sweets and gum","Bones, cooked","Blue cheese","Coffee and tea","Dough, raw","Christmas pudding, cake and mince pies","Stuffing","Fruit cake, malt loaf and hot cross buns","Anything mouldy","Nutmeg","Foxglove","Yew","Mushrooms, wild"];
  for(const n of dogCat)for(const i of[0,1])assert.equal(get(n).is[i][0],"!",n+" / "+PETS[i]);
  for(const n of["Avocado","Rhubarb","Chocolate","Beans, dried or raw","Potato, raw or green","Tomato, green, or the plant","Foxglove","Yew"])assert.equal(get(n).is[2][0],"!",n+" / hens");
  assert.equal(get("Lilies").is[1][0],"!");assert.equal(get("Beans, dried or raw").is[0][0],"!");assert.equal(get("Potato, raw or green").is[0][0],"!");assert.equal(get("Corn on the cob").is[0][0],"!");
});
test("no word leads to two different foods",()=>{const seen={};for(const f of FOODS)for(const w of[f.name,...f.also]){const k=w.toLowerCase();assert.ok(!seen[k]||seen[k]==f.name,k+": "+seen[k]+" and "+f.name);seen[k]=f.name}});
test("the Christmas tab has everything it should",()=>{assert.ok(XMAS.every(Boolean));for(const f of FOODS)if(f.group=="Christmas")assert.ok(XMAS.includes(f),f.name)});
test("searching",()=>{
  const top=q=>search(q)[0]?.food.name;
  for(const[q,n]of[["satsuma","Orange and satsuma"],["mince pies","Christmas pudding, cake and mince pies"],["Sprouts","Brussels sprouts"],["brocolli","Broccoli"],["avacado","Avocado"],["choclate","Chocolate"],["tea bags","Coffee and tea"],["spag bol","Curry, Chinese and other leftovers"],["turkey","Turkey"],["chicken","Chicken"],["roast potatoes","Roast potatoes and chips"],["toadstool","Mushrooms, wild"],["rhubarb crumble","Rhubarb"],["potato peelings","Potato, raw or green"],["dandelions","Dandelion"]])assert.equal(top(q),n,q);
  assert.deepEqual(search("zzzz"),[]);assert.deepEqual(search("  "),[]);
  assert.equal(search("grapes")[0].exact,true);assert.equal(search("gra")[0].exact,false);
});
