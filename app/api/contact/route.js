import clientPromise from "@/lib/mongodb"

export async function POST(request) {
    const body= await request.json()
    const client = await clientPromise
    const db= client.db('urlshorten')
    const collection=db.collection("contact")
//     check if short already exsist


    const result = await collection.insertOne({
        name:body.name,
        email:body.email,
        message:body.message,
    })

    return Response.json({success:true,error:false,message:"Form data has been saved"})
}