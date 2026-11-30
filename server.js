export default {async fetch(request,env){
const url=new URL(request.url);
const json=(data,status=200)=>Response.json(data,{status,headers:{'Cache-Control':'no-store'}});
if(url.pathname==='/api/enquiry'){
 if(request.method!=='POST')return json({error:'Method not allowed'},405);
 if(request.headers.get('origin')!==url.origin)return json({error:'Invalid request origin'},403);
 if(!env.RESEND_API_KEY||!env.COMPANY_EMAIL||!env.EMAIL_FROM)return json({error:'Email enquiries are not available yet. The workshop must configure its email delivery details.'},503);
 if(Number(request.headers.get('content-length')||0)>16000000)return json({error:'Total upload limit is 15 MB.'},413);
 try{const form=await request.formData();if(form.get('website'))return json({error:'Unable to accept enquiry.'},400);
 const details=String(form.get('details')||'');const email=String(form.get('email')||'');
 if(details.length<10||details.length>12000||!/^\S+@\S+\.\S+$/.test(email))return json({error:'Please check your enquiry and email address.'},400);
 const files=form.getAll('photos');if(files.length>5)return json({error:'Maximum five photographs.'},400);let total=0;const attachments=[];
 for(const file of files){if(typeof file==='string')continue;total+=file.size;if(file.size>5000000||total>15000000)return json({error:'Upload limit exceeded.'},413);const bytes=new Uint8Array(await file.arrayBuffer());const jpg=bytes[0]===255&&bytes[1]===216&&bytes[2]===255;const png=bytes[0]===137&&bytes[1]===80&&bytes[2]===78&&bytes[3]===71;const webp=String.fromCharCode(...bytes.slice(0,4))==='RIFF'&&String.fromCharCode(...bytes.slice(8,12))==='WEBP';if(!jpg&&!png&&!webp)return json({error:'Only valid JPG, PNG and WEBP photographs are accepted.'},400);let s='';for(let i=0;i<bytes.length;i+=8192)s+=String.fromCharCode(...bytes.subarray(i,i+8192));attachments.push({filename:`damage-${attachments.length+1}.${jpg?'jpg':png?'png':'webp'}`,content:btoa(s)});}
 const result=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:`Bearer ${env.RESEND_API_KEY}`,'Content-Type':'application/json'},body:JSON.stringify({from:env.EMAIL_FROM,to:env.COMPANY_EMAIL,reply_to:email,subject:'KAY website repair enquiry',text:details,attachments})});
 if(!result.ok)return json({error:'The email provider could not accept your enquiry. Please try again later.'},502);const receipt=await result.json();if(!receipt.id)return json({error:'Delivery acceptance could not be confirmed.'},502);return json({message:'Your enquiry was accepted by our email provider. The workshop will respond using your details.'});
 }catch{return json({error:'Unable to process this enquiry. Please check the details and try again.'},400);}
}
if(url.pathname==='/robots.txt')return new Response(`User-agent: *\nAllow: /\nSitemap: ${url.origin}/sitemap.xml`,{headers:{'Content-Type':'text/plain'}});
if(url.pathname==='/sitemap.xml')return new Response(`<?xml version="1.0"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['',"services/detailing-and-protection","services/vinyl-wrapping","services/paint-protection-film","services/ceramic-coating","services/detailing","services/car-covers",'about','services','gallery','our-work','quote','contact'].map(p=>`<url><loc>${url.origin}/${p}</loc></url>`).join('')}</urlset>`,{headers:{'Content-Type':'application/xml'}});
if(!["/services/detailing-and-protection","/services/vinyl-wrapping","/services/paint-protection-film","/services/ceramic-coating","/services/detailing","/services/car-covers",'/','/about','/services','/gallery','/our-work','/quote','/contact','/privacy','/terms'].includes(url.pathname))return new Response('Page not found',{status:404});
return new Response(HTML,{headers:{'Content-Type':'text/html;charset=utf-8','X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin','Content-Security-Policy':"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src https://fonts.gstatic.com; img-src 'self' https://images.unsplash.com blob: data:; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'"}});
}};
