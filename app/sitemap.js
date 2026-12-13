import {createClient} from "../lib/supabase/server";
const BASE_URL="https://omogiwa.com";
export default async function sitemap(){
 const routes=["","/about","/contact","/hire","/ai","/tools","/blogs","/portfolio","/portfolio/brand-design","/portfolio/ododo-lab","/portfolio/web-design","/portfolio/digital-strategy","/tools/frame-picker","/tools/svg-to-png","/blogs/relationship-between-anatomy-and-design","/blogs/building-across-disciplines","/blogs/making-ideas-tangible","/blogs/help-my-sister-become-a-doctor","/journal","/journal/from-ododo-to-giwa","/privacy"];
 const entries=routes.map(route=>({url:`${BASE_URL}${route}`,changeFrequency:"monthly",priority:route===""?1:["/about","/portfolio","/contact","/tools","/blogs"].includes(route)?0.8:0.7}));
 try{const db=await createClient();const {data,error}=await db.from("content").select("slug,published_at,updated_at").eq("content_type","blog").eq("status","published");if(error)throw error;for(const article of data||[])if(article.slug)entries.push({url:`${BASE_URL}/articles/${encodeURIComponent(article.slug)}`,lastModified:article.updated_at||article.published_at||undefined,changeFrequency:"monthly",priority:0.65});}catch(error){console.error("Sitemap CMS lookup failed:",error);}
 return entries;
}