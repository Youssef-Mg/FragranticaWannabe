/* const declarations of elements */

const selected = document.getElementById("selected");
const rate = document.querySelector(".ratethisbih");
const currentlyWearingTxt = document.getElementById("currentlyWearing");
const fragranceSelection = document.getElementById("selectAFragrance");
const selectedImg = document.getElementById("selectedImg");
const goToSelected = document.getElementById("goToSelected");


/* fragrance objects */

let fragrancesArray = [

    {
        name: "1 Million",
        img: "images/2mil.webp",
        house: "Rabanne",
        status: "owned",
        page: "1Mil.html",
        topNotes: "Blood Mandarin - Grapefruit - Mint",
        middleNotes: "Cinnamon - Spicy Notes - Rose",
        bottomNotes: "Amber - Leather - Woody Notes - Patchouli"
    },

    {
        name: "212 VIP",
        img: "images/212Vip.png",
        house: "Carolina Herrera",
        status: "preOwned",
        page: "212vip.html",
        topNotes: "Black Pepper - Caviar - Lime",
        middleNotes: "Violet Leaf",
        bottomNotes: "Woody Notes"
    },

    {
        name: "Bleu de Chanel",
        img: "images/bdchanel.png",
        house: "Chanel",
        status: "owned",
        page: "BDC.html",
        topNotes: "Grapefruit - Lemon - Mint - Pink Pepper",
        middleNotes: "Ginger - Nutmeg - Jasmine",
        bottomNotes: "Incense - Cedar - Vetiver - Sandalwood "
    },

    {
        name: "Black XS",
        img: "images/blackXS.png",
        house: "Rabanne",
        status: "preOwned",
        page: "blackXS.html",
        topNotes: "Amfali Lemon - Lavender",
        middleNotes: "Cypriol Oil - Sea Notes ",
        bottomNotes: "Amber - Patchouli"
    },

    {
        name: "Boss The Scent",
        img: "images/BOSS.png",
        house: "Hugo Boss",
        status: "preOwned",
        page: "boss.html",
        topNotes: "Ginger - Mandarin Orange - Bergamot",
        middleNotes: "Manika - Lavender",
        bottomNotes: "Leather - Woody Notes"
    },

    {
        name: "Eros",
        img: "images/versaceEros.png",
        house: "Versace",
        status: "owned",
        page: "Eros.html",
        topNotes: "Mint - Green Apple - Lemon",
        middleNotes: "Tonka Bean - Ambroxan - Geranium",
        bottomNotes: "Madagascar Vanilla - Cedar - Vetiver - Oakmoss"
    },

    {
        name: "Eros Flame",
        img: "images/ErosFlame.png",
        house: "Versace",
        status: "buy-list",
        page: "erosFlame.html",
        topNotes: "Mandarin Orange - Madagascar Pepper - Lemon - Chinotto - Rosemary",
        middleNotes: "Geranium - Rose - Pepperwood ",
        bottomNotes: "Vanilla - Tonka Bean - Sandalwood - Texas Cedar - Patchouli - Oakmoss "
    },

    {
        name: "Lacoste",
        img: "images/lacoste.png",
        house: "Lacoste",
        status: "preOwned",
        page: "lacoste.html",
        topNotes: "Birch - Lemon Verbana - Grapefruit",
        middleNotes: "Bergamot - lavender - Thyme",
        bottomNotes: "Black Fig - Melon "
    },

    {
        name: "Le Male Elixir",
        img: "images/leMaleElixir.png",
        house: "Jean Paul Gaultier",
        status: "owned",
        page: "leMaleElixir.html",
        topNotes: "Lavender - Mint",
        middleNotes: "Vanilla - Mint",
        bottomNotes: "Honey - Tonka Bean - Tobacco"
    },

    {
        name: "Mousuf",
        img: "images/mousuf.png",
        house: "Ard Al Zaafran",
        status: "owned",
        page: "mousuf.html",
        topNotes: "Pineapple - Lemon - Bergamot",
        middleNotes: "Hazelnut - Black Pepper",
        bottomNotes: "Amberwood - Cedarwood - Patchouli"
    },

    {
        name: "Ombre Nomade",
        img: "images/LVombre.png",
        house: "Louis Vuitton",
        status: "buy-list",
        page: "ombre.html",
        topNotes: "Agarwood (Oud) - Rose - Incense",
        middleNotes: "Raspberry - Saffron - Amberwood - Benzoin",
        bottomNotes: "Birch - Geranium"
    },

    {
        name: "Royale Blue",
        img: "images/blueRoyale.png",
        house: "Rasasi",
        status: "preOwned",
        page: "royaleBlue.html",
        topNotes: "Sea Notes - Bergamot - Melon - Galbanum",
        middleNotes: "Lavender - Violet - Jasmine - Rose",
        bottomNotes: "Musk - Sandalwood - Cedar - Amber - Patchouli"
    },

    {
        name: "Scandal Pour Homme",
        img: "images/scandalHomme.png",
        house: "Jean Paul Gaultier",
        status: "preOwned",
        page: "scandal.html",
        topNotes: "Mandarin Orange - Clary Sage",
        middleNotes: "Caramel - Tonka Bean",
        bottomNotes: "Vetiver"
    },

    {
        name: "Sculpture",
        img: "images/sculpture.png",
        house: "Nikos",
        status: "preOwned",
        page: "sculpture.html",
        topNotes: "Orange Blossom - Lemon - Bergamot - Mandarin Orange",
        middleNotes: "Jasmine - Lily - Geranium - Rose",
        bottomNotes: "Tonka Bean - Benzoin - Amber - Cedar"
    },

    {
        name: "Silver Scent",
        img: "images/ss.png",
        house: "Jacques Bogart",
        status: "preOwned",
        page: "silverScent.html",
        topNotes: "Orange Blossom - Lemon",
        middleNotes: "Lavender - Cardamom - Nutmeg - Rosemary - Coriander - Geranium",
        bottomNotes: "Litchi - Tonka Bean - Teak Wood - Vetiver"
    },
    
    {
        name: "Spicebomb Extreme",
        img: "images/SPICEBOMB.png",
        house: "Viktor & Rolf",
        status: "buy-list",
        page: "spicebomb.html",
        topNotes: "Vanilla - Tobacco",
        middleNotes: "Cinnamon - Cumin",
        bottomNotes: "Bourbon Whiskey - Saffron"
    },

    {
        name: "Tobacco Vanille",
        img: "images/tobacco.png",
        house: "Tom Ford",
        status: "owned",
        page: "TFTobacco.html",
        topNotes: "Tobacco Leaf - Spicy notes",
        middleNotes: "Vanilla - Cacao - Tonka Bean - Tobacco Blossom",
        bottomNotes: "Dried Fruits - Woody Notes"
    },

    {
        name: "Ultra Male",
        img: "images/JPG-ultraMale.png",
        house: "Jean Paul Gaultier",
        status: "owned",
        page: "ultraMale.html",
        topNotes: "Pear - Lavender - Mint - Bergamot - Lemon",
        middleNotes: "Cinnamon - Clary Sage - Caraway",
        bottomNotes: "Black Vanilla Husk - Amber - patchouli - Cedar"
    },

    {
        name: "Y EDP",
        img: "images/Y.png",
        house: "Yves Saint Laurent",
        status: "buy-list",
        page: "Y.html",
        topNotes: "Apple - Ginger - Bergamot",
        middleNotes: "Sage - Juniper Berries - Geranium",
        bottomNotes: "Amberwood - Tonka Bean - Cedar - Vetiver - Olibanum"
    },

]


/* rating each fragrance */
if(selected){
    selected.value = "0"
selected.addEventListener("change" , () => {
    if(Number(selected.value) > 8){
    rate.textContent = "sentiment_excited";
    rate.style.color = " #ff6fbe";
    console.log("SUCCESS");
    }else if(Number(selected.value)<9 && Number(selected.value)> 6){
        rate.textContent = "sentiment_satisfied";
        rate.style.color = "#09ff00";
        console.log(selected.value);
    }else if(Number(selected.value)<7 && Number(selected.value)>4){
        rate.textContent = "sentiment_neutral";
        rate.style.color = "#fff700";
        console.log(selected.value);
    }else if(Number(selected.value)<5 && Number(selected.value)> 2){
        rate.textContent = "sentiment_dissatisfied";
        rate.style.color = "#0a0db4";
        console.log(selected.value);
    }else if(Number(selected.value)<3){
        rate.textContent = "sentiment_extremely_dissatisfied";
        rate.style.color = "#ff0000";
        console.log(selected.value);
    }
}
)
}



/*  */

if(fragranceSelection){
    currentlyWearingTxt.textContent = "What Are You Currently Wearing?";
    for(let fragrance of fragrancesArray){
        if(fragrance.status === "owned"){
            const newOption = document.createElement('option');
            newOption.textContent = fragrance.name;
            fragranceSelection.appendChild(newOption);
            console.log(newOption);

            
        }}
        fragranceSelection.addEventListener("change" , () => {

            const selectedFragrance = fragrancesArray.find(
                fragrance => fragrance.name === fragranceSelection.value
             );

             if(selectedFragrance){
                currentlyWearingTxt.textContent = "Currently Wearing:";
                selectedImg.setAttribute("src" , selectedFragrance.img );
                selectedImg.style.height = "400px";
                goToSelected.setAttribute("href" , selectedFragrance.page);
             }
            
    })

    
}

    
