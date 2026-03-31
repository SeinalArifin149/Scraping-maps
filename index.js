const puppeteer = require('puppeteer')
const CreateCsvWriter = require('csv-writer').createObjectCsvWriter;

( async() => {
   const url ='Anggep ini url'
   const browser = await puppeteer.launch({
    headless: false,
    defaultViewport : null
   });

   const page = await browser.newPage()

   await page.goto(url, { waitUntil: 'networkidle2' })

    await page.waitForSelector('h1,DUwDvf', { timeout: 15000 });

    await page.waitForTimeout(3000)

    const data = await page.evaluate(()=>{
        const nama = document.querySelector('h1,DUwDvF')?.innerText || '';
        
        const rating =document.querySelector('span[aria-label*="bintang"]')?.innerText || '' ;

        const review =document.querySelector('span[aria-label*="ulasan"]')?.innerText || '' ;

        const alamat = document.querySelector('button[data-item-id = "address"]')
        
        return {
            nama,
            rating,
            review,
            alamat

        }
        
        console.log("Data berhasil di scraping")
        const csvWritter =CreateCsvWriter ({
            path :'Dataset Aermataebu.csv',
            header : [
                {id: 'nama', title: 'nama_tempat'},
                {id: 'rating', title: 'rating'},
                {id: 'review', title: 'review'},
                {id: 'alamat', title: 'nama_tempat'}
            ]
        })
    }
    );

    await csvWritter.writeRecords(data)

    console.log("Data berhjasil masuk ke csv bg")
    await browser.close()
    

})
