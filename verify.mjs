import assert from 'node:assert/strict';
import worker from './dist/server/index.js';
for(const path of ["/services/detailing-and-protection","/services/vinyl-wrapping","/services/paint-protection-film","/services/ceramic-coating","/services/detailing","/services/car-covers",'/','/about','/services','/gallery','/our-work','/quote','/contact','/privacy','/terms','/robots.txt','/sitemap.xml']){const r=await worker.fetch(new Request('https://example.com'+path),{});assert.equal(r.status,200,path)}
assert.equal((await worker.fetch(new Request('https://example.com/nope'),{})).status,404);
const post=(origin='https://example.com')=>new Request('https://example.com/api/enquiry',{method:'POST',headers:{origin},body:new FormData()});
assert.equal((await worker.fetch(post(),{})).status,503);
assert.equal((await worker.fetch(post('https://wrong.com'),{})).status,403);
const env={RESEND_API_KEY:'test',COMPANY_EMAIL:'test@example.com',EMAIL_FROM:'test@example.com'};
assert.equal((await worker.fetch(post(),env)).status,400);
const f=new FormData();f.set('details','A sufficiently detailed repair enquiry');f.set('email','a@example.com');f.append('photos',new Blob(['invalid'],{type:'image/png'}),'test.png');
assert.equal((await worker.fetch(new Request('https://example.com/api/enquiry',{method:'POST',headers:{origin:'https://example.com'},body:f}),env)).status,400);
console.log('Passed: all routes, missing email configuration, request origin, input validation and invalid image signature.');
