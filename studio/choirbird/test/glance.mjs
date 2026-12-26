import {chromium} from 'playwright-core';
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox','--allow-file-access-from-files']});
for(const [n,w,h,c] of [['p',390,844,'light'],['d',760,900,'dark']]){const p=await b.newPage({viewport:{width:w,height:h},colorScheme:c});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('file:///home/claude/biz/glance/index.html');await p.waitForTimeout(900);console.log(n,await p.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,document.body.scrollHeight]));await p.screenshot({path:`/tmp/g_${n}.jpg`,type:'jpeg',quality:80,fullPage:true})}
await b.close();
