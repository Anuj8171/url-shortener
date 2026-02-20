import clientPromise from "../lib/mongodb";
import { redirect } from "next/navigation";

export default async function Page({params}){
const shorten =( await params).shorten;
const client = await clientPromise;
const db = client.db("url-shortener");
const collection = db.collection("urls");
const data = await collection.findOne({shortUrl:shorten});
if(data){
    redirect(data.url);
}else{
    redirect("/");
}


}