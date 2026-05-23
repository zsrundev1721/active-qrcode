#cmd.sh

cd /www/wwwroot/km.cdn001-baidu.com
git pull
npm run build
cd /www/wwwroot/km.cdn001-baidu.com/node
npm run build
pm2 restart all
