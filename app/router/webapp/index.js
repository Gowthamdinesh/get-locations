
let Locations=document.getElementById('loc');
let lat;
let lon;
let list1=document.getElementById('list1')
let list2=document.getElementById('list2')
let getbtn=document.getElementById('gb')
let frame=document.getElementById('iframe')
let res=``

async function locationFetch(){
    const l=Locations.value;
    Locations.value=''
    console.log(l);
    let response= await fetch(`/odata/v4/my-location/locationGeter(address='${l}')`)
    //console.log(response)
    let data=await response.json()
    console.log(data);
    let record=data.value[0]
    console.log(record);
    lat=record.latitude
    lon=record.longitude
    list1.innerHTML=`Latitude : ${record.latitude}`
    list2.innerHTML=`Longitude : ${record.longitude}` 
    getbtn.style.display="block";

}
 async function getMap() {
    console.log('IFRAME');
    
    frame.src=`https://maps.google.com/maps?q=${lat},${lon}&z=15&output=embed`
 }




