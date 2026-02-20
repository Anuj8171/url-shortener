import clientPromise from "@/app/lib/mongodb";

export async function POST(request){
const body = await request.json();
let client =await clientPromise;
const db = client.db("url-shortener");
const existing = await db.collection("urls").findOne({shortUrl:body.shortUrl});
if(existing){
    return Response.json({success:false,error:true,message:"Short URL already exists"});
}

const collection = db.collection("urls");
await collection.insertOne({
    url:body.url,
    shortUrl:body.shortUrl,
})
return Response.json({success:true,error:false,message:"URL genrated successfully"});
}