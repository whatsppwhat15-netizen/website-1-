// Run with node server.js. Enquiries are saved locally in data/enquiries.jsonl.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp'};
const pages = new Set(['index.html','about.html','courses.html','faculty.html','facilities.html','gallery.html','contact.html','styles.css','script.js']);
function reply(res, status, body, type='application/json') {
  res.writeHead(status, {'Content-Type':type});
  res.end(body);
}
http.createServer((req,res) => {
  const pathname = new URL(req.url, 'http://localhost').pathname;
  if (req.method === 'POST' && pathname === '/api/enquiries') {
    let body = '';
    req.on('data', chunk => {
      body += chunk;
      if (body.length > 12000) req.destroy();
    });
    req.on('end', () => {
      try {
        const input = JSON.parse(body);
        const limits = {name:100,email:254,phone:40,course:150,message:3000};
        const record = {};
        for (const [key,max] of Object.entries(limits)) {
          if (input[key] != null && typeof input[key] !== 'string') throw new Error();
          record[key] = (input[key] || '').trim();
          if (record[key].length > max) throw new Error();
        }
        if (!record.name || !record.course || !record.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(record.email)) throw new Error();
        record.receivedAt = new Date().toISOString();
        const directory = process.env.ENQUIRY_DIR || path.join(root,'data');
        fs.mkdirSync(directory,{recursive:true});
        fs.appendFileSync(path.join(directory,'enquiries.jsonl'), JSON.stringify(record)+'\n','utf8');
        reply(res,201,'{"received":true}');
      } catch {
        reply(res,400,'{"received":false}');
      }
    });
    return;
  }
  const file = pathname === '/' ? 'index.html' : pathname.slice(1);
  if (req.method !== 'GET' && req.method !== 'HEAD') return reply(res,405,'{}');
  if (!pages.has(file) && !/^assets\/[a-zA-Z0-9_-]+\.(jpg|png|svg|webp)$/.test(file)) return reply(res,404,'Not found','text/plain');
  const target = path.join(root,file);
  fs.readFile(target,(error,bytes) => {
    if (error) return reply(res,404,'Not found','text/plain');
    reply(res,200,req.method === 'HEAD' ? '' : bytes,types[path.extname(file)] || 'application/octet-stream');
  });
}).listen(Number(process.env.PORT || 3000), process.env.HOST || '127.0.0.1', () => {
  console.log(`BEST ACADEMY is running at http://127.0.0.1:${process.env.PORT || 3000}`);
});
