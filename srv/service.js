const cds= require('@sap/cds');
const { results } = require('@sap/cds/lib/utils/cds-utils');
const axios = require('axios');

module.exports=cds.service.impl(async function(){

    this.on('locationGeter',async(req)=>{
        const {address}=req.data
        let Latitude;
        let Longitude;
        

    try {
        const url = `https://nominatim.openstreetmap.org/search`;

        const response = await axios.get(url, {
        params: {
            q:address,
            format: 'json',
            limit: 1
        },
        headers: {
            'User-Agent': 'my-app' 
        }

        });
        //console.log(response)

        if (response.data.length === 0) {
        console.log("Location not found");
        return;
        }
        const result = response.data[0];
        // console.log("Place:", address);
        // console.log("Latitude:", result.lat);
        // console.log("Longitude:", result.lon);
        Latitude=result.lat;
        Longitude=result.lon;
        

    } catch (error) {
        console.error("Error:", error.message);
    }

    try{
        console.log(Longitude);
        console.log(Latitude)
        
        const record=await axios.get(`https://nominatim.openstreetmap.org/reverse`,{
             params: {
                lat: Latitude,
                lon: Longitude,
                format: "json"
            },headers: {
                "User-Agent": "my-app"
            }
        })
        //console.log(record)
        console.log('-----ADDRESS OF THE GIVEN LOCATION-----');
        console.log(record.data)
        console.log(record.data.address)
        const result=record.data.address
        return {
            country:result.country,
            state:result.state,
            district:result.state_district,
            taluk:result.county,
            pincode:result.postcode,
            latitude:record.data.lat,
            longitude:record.data.lon
        }
    }
    catch(err){
        console.log(err,'something went wrong...');
        
    }
    })
})