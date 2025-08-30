import clientPromise from "@/lib/mongodb"

export async function POST(request) {
    const body= await request.json()
    const client = await clientPromise
    const db= client.db('urlshorten')
    const collection=db.collection("url")
//     check if short already exsist

const shorturl=await collection.findOne({shorturl:body.shorturl})
if(shorturl){
    return Response.json({success:false,error:true,message:"URL already exsist."})

}
    const result = await collection.insertOne({
        url:body.url,
        shorturl:body.shorturl
    })

    return Response.json({success:true,error:false,message:"Short URL genrated successfuly."})
}