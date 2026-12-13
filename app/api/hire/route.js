import {NextResponse} from "next/server";
import {supabase} from "../../../lib/supabase";
const MAX_FILE_BYTES=10*1024*1024;
const ALLOWED_SERVICES=["Brand & Visual Design","Web & Digital Design","Digital Strategy"];
const ALLOWED_FILE_TYPES=["application/pdf","image/jpeg","image/png","image/webp"];
const clean=(v,max=500)=>typeof v==="string"?v.trim().slice(0,max):"";
export async function POST(request){
 try{
  const body=await request.json();
  if(!body||typeof body!=="object"||Array.isArray(body))return NextResponse.json({error:"Invalid inquiry data."},{status:400});
  const fullName=clean(body.fullName,120),email=clean(body.email,254).toLowerCase();
  const services=Array.isArray(body.services)?[...new Set(body.services)]:[];
  const uploadedFiles=Array.isArray(body.uploadedFiles)?body.uploadedFiles:[];
  if(!fullName)return NextResponse.json({error:"Full name is required."},{status:400});
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return NextResponse.json({error:"Enter a valid email address."},{status:400});
  if(!services.length||services.some(s=>!ALLOWED_SERVICES.includes(s)))return NextResponse.json({error:"Please select valid services."},{status:400});
  if(uploadedFiles.length>5||uploadedFiles.some(file=>!file||typeof file!=="object"||typeof file.path!=="string"||!/^\d{10,}-[0-9a-f-]{36}-[a-z0-9._-]{1,180}$/i.test(file.path)||!ALLOWED_FILE_TYPES.includes(file.type)||!Number.isInteger(file.size)||file.size<1||file.size>MAX_FILE_BYTES))return NextResponse.json({error:"Use up to five PDF, JPG, PNG or WebP files, each no larger than 10 MB."},{status:400});
  const answers=body.answers&&typeof body.answers==="object"&&!Array.isArray(body.answers)?body.answers:{};
  if(JSON.stringify(answers).length>60000)return NextResponse.json({error:"The inquiry is too large. Please shorten your answers and try again."},{status:413});
  const {error}=await supabase.from("hire_inquiries").insert([{full_name:fullName,email,phone:clean(body.phone,40)||null,company_name:clean(body.companyName,160)||null,client_type:clean(body.clientType,80)||null,location:clean(body.location,160)||null,website:clean(body.website,300)||null,discovery_source:clean(body.discoverySource,120)||null,previous_client:body.previousClient===true||["yes","Yes"].includes(body.previousClient),services,answers,uploaded_files:uploadedFiles}]);
  if(error){console.error("Hire form submission failed:",error);return NextResponse.json({error:"We couldn't submit your inquiry. Please try again."},{status:500});}
  return NextResponse.json({success:true});
 }catch(error){console.error("Hire API error:",error);return NextResponse.json({error:"Something went wrong. Please try again."},{status:500});}
}