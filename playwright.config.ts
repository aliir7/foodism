import {defineConfig} from '@playwright/test';
export default defineConfig({testDir:'./tests',use:{baseURL:'http://localhost:5173'},webServer:{command:'npm run dev -- --host 127.0.0.1',url:'http://localhost:5173',reuseExistingServer:true},projects:[{name:'mobile',use:{viewport:{width:390,height:844}}},{name:'desktop',use:{viewport:{width:1440,height:1000}}}]});
