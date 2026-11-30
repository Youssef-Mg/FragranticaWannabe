/* const declarations of elements */

const selected = document.getElementById("selected");
const rate = document.querySelector(".ratethisbih");
const currentlyWearingTxt = document.getElementById("currentlyWearing");
const fragranceSelection = document.getElementById("selectAFragrance");
const selectedImg = document.getElementById("selectedImg");
const goToSelected = document.getElementById("goToSelected");

/* const elements of temp page */

const firstAccord = document.getElementById("firstAccord");
const secondAccord = document.getElementById("secondAccord");
const thirdAccord = document.getElementById("thirdAccord");
const fourthAccord = document.getElementById("fourthAccord");
const fifthAccord = document.getElementById("fifthAccord");
const about = document.getElementById("about");
const topNotesDiv = document.getElementById("topNotesDiv");
const middleNotesDiv = document.getElementById("middleNotesDiv");
const baseNotesDiv = document.getElementById("baseNotesDiv");
const displayedImg = document.getElementById("displayedImg");



/* fragrances array */

let fragrancesArray = [

    {
        name: "1 Million",
        img: "images/2mil.webp",
        house: "Rabanne",
        status: "owned",
        page: "1Mil.html",
        topNotes: ["Blood Mandarin" , "Grapefruit" , "Mint"],
        middleNotes: ["Cinnamon" , "Spicy Notes" , "Rose"],
        bottomNotes: ["Amber" , "Leather" , "Woody Notes" , "Patchouli"],
        pros: ["Inviting Scent" ,  "Excellent for Cold Weather" , "Massive Compliment Getter(Especially from women)"],
        cons: ["Common 'NPC' pick for young guys" ,  "Victim of its own commercial success"],
        occasions: ["Nights Out" , "Casual Settings"]
    },

    {
        name: "212 VIP",
        img: "images/212Vip.png",
        house: "Carolina Herrera",
        status: "preOwned",
        page: "212vip.html",
        topNotes: ["Black Pepper" , "Caviar" , "Lime"],
        middleNotes: ["Violet Leaf"],
        bottomNotes: ["Woody Notes"]
        
    },

    {
        name: "Bleu de Chanel",
        img: "images/bdchanel.png",
        house: "Chanel",
        status: "owned",
        page: "BDC.html",
        topNotes: ["Grapefruit" , "Lemon" , "Mint" , "Pink Pepper"],
        middleNotes: ["Ginger" , "Nutmeg" , "Jasmine"],
        bottomNotes: ["Incense" , "Cedar" , "Vetiver" , "Sandalwood"],
        pros: ["Versatile and Flexiable" , "Confidence Boosting"],
        cons: ["Does not last" , "Lacks Complexity"],
        occasions: ["Office" , "Formal Wear"]
    },

    {
        name: "Black XS",
        img: "images/blackXS.png",
        house: "Rabanne",
        status: "preOwned",
        page: "blackXS.html",
        topNotes: ["Amfali Lemon" , "Lavender"],
        middleNotes: ["Cypriol Oil" , "Sea Notes"],
        bottomNotes: ["Amber" , "Patchouli"],
        /* pros: [],
        cons: [],
        occasions: [] */
    },

    {
        name: "Boss The Scent",
        img: "images/BOSS.png",
        house: "Hugo Boss",
        status: "preOwned",
        page: "boss.html",
        topNotes: ["Ginger" , "Mandarin Orange" , "Bergamot"],
        middleNotes: ["Manika" , "Lavender"],
        bottomNotes: ["Leather" , "Woody Notes"],
        /* pros: [],
        cons: [],
        occasions: [] */
    },

    {
        name: "Eros",
        img: "images/versaceEros.png",
        house: "Versace",
        status: "owned",
        page: "Eros.html",
        topNotes: ["Mint" , "Green Apple" , "Lemon"],
        middleNotes: ["Tonka Bean" , "Ambroxan" , "Geranium"],
        bottomNotes: ["Madagascar Vanilla" , "Cedar" , "Vetiver" , "Oakmoss"],
        pros: ["Attention-Grabbing" , "Versatile" , "Suitable for All Ages"],
        cons: ["Overly Common" , "Some find it Synthetic"],
        occasions: ["Daily-Wear" , "Nights-Out" , "Social-Settings"]
    },

    {
        name: "Eros Flame",
        img: "images/ErosFlame.png",
        house: "Versace",
        status: "buy-list",
        page: "erosFlame.html",
        topNotes: ["Mandarin Orange" , "Madagascar Pepper" , "Lemon" , "Chinotto" , "Rosemary"],
        middleNotes: ["Geranium" , "Rose" , "Pepperwood"],
        bottomNotes: ["Vanilla" , "Tonka Bean" , "Sandalwood" , "Texas Cedar" , "Patchouli" , "Oakmoss"],
        pros: ["Seductive Scent" , "Bright opening" , "Highly Complimented by Women"],
        cons: ["Spiciness could be Polarizing"],
        occasions: ["Casual-Settings" , "Daily Wear"]
    },

    {
        name: "Lacoste",
        img: "images/lacoste.png",
        house: "Lacoste",
        status: "preOwned",
        page: "lacoste.html",
        topNotes: ["Birch" , "Lemon Verbana" , "Grapefruit"],
        middleNotes: ["Bergamot" , "lavender" , "Thyme"],
        bottomNotes: ["Black Fig" , "Melon"],
        /* pros: [],
        cons: [],
        occasions: [] */
    },

    {
        name: "Le Male Elixir",
        img: "images/leMaleElixir.png",
        house: "Jean Paul Gaultier",
        status: "owned",
        page: "leMaleElixir.html",
        topNotes: ["Lavender" , "Mint"],
        middleNotes: ["Vanilla" , "Mint"],
        bottomNotes: ["Honey" , "Tonka Bean" , "Tobacco"],
        pros: ["Excellent for Winter Nights" , "Quality Bottle and Packaging" , "Compliment-Magnet" , "Powerful, Room-filling Performance"],
        cons: ["Too Heavy for Summer Heat" , "Not a Safe Blind Buy" , "Potentially Cloying"],
        occasions: ["Date Nights" , "Social-outings"]
    },

    {
        name: "Mousuf",
        img: "images/mousuf.png",
        house: "Ard Al Zaafran",
        status: "owned",
        page: "mousuf.html",
        topNotes: ["Pineapple" , "Lemon" , "Bergamot"],
        middleNotes: ["Hazelnut" , "Black Pepper"],
        bottomNotes: ["Amberwood" , "Cedarwood" , "Patchouli"],
        pros: ["Exceptional Price-to-Value Ratio" , "Long-Lasting" , "Unisex Appeal"],
        cons: ["Polarizing Scent" , "Could be Cloying if Oversprayed"],
        occasions: ["Semi-Casual Settings" , "Cold Weather"]
    },

    {
        name: "Ombre Nomade",
        img: "images/LVombre.png",
        house: "Louis Vuitton",
        status: "buy-list",
        page: "ombre.html",
        topNotes: ["Agarwood (Oud)" , "Rose" , "Incense"],
        middleNotes: ["Raspberry" , "Saffron" , "Amberwood" , "Benzoin"],
        bottomNotes: ["Birch" , "Geranium"],
        pros: ["Deep , refined scent" , "Evokes a dark atmosphere"],
        cons: ["Too Heavy" , "Polarizing Scent"],
        occasions: ["Formal Events" , "Date Nights" , "Special Occasions"]
    },

    {
        name: "Royale Blue",
        img: "images/blueRoyale.png",
        house: "Rasasi",
        status: "preOwned",
        page: "royaleBlue.html",
        topNotes: ["Sea Notes" , "Bergamot" , "Melon" , "Galbanum"],
        middleNotes: ["Lavender" , "Violet" , "Jasmine" , "Rose"],
        bottomNotes: ["Musk" , "Sandalwood" , "Cedar" , "Amber" , "Patchouli"],
        /* pros: [],
        cons: [],
        occasions: [] */
    },

    {
        name: "Scandal Pour Homme",
        img: "images/scandalHomme.png",
        house: "Jean Paul Gaultier",
        status: "preOwned",
        page: "scandal.html",
        topNotes: ["Mandarin Orange" , "Clary Sage"],
        middleNotes: ["Caramel" , "Tonka Bean"],
        bottomNotes: ["Vetiver"],
        /* pros: [],
        cons: [],
        occasions: [] */
    },

    {
        name: "Sculpture",
        img: "images/sculpture.png",
        house: "Nikos",
        status: "preOwned",
        page: "sculpture.html",
        topNotes: ["Orange Blossom" , "Lemon" , "Bergamot" , "Mandarin Orange"],
        middleNotes: ["Jasmine" , "Lily" , "Geranium" , "Rose"],
        bottomNotes: ["Tonka Bean" , "Benzoin" , "Amber" , "Cedar"],
        /* pros: [],
        cons: [],
        occasions: [] */
    },

    {
        name: "Silver Scent",
        img: "images/ss.png",
        house: "Jacques Bogart",
        status: "preOwned",
        page: "silverScent.html",
        topNotes: ["Orange Blossom" , "Lemon"],
        middleNotes: ["Lavender" , "Cardamom" , "Nutmeg" , "Rosemary" , "Coriander" , "Geranium"],
        bottomNotes: ["Litchi" , "Tonka Bean" , "Teak Wood" , "Vetiver"],
        /* pros: [],
        cons: [],
        occasions: [] */
    },
    
    {
        name: "Spicebomb Extreme",
        img: "images/SPICEBOMB.png",
        house: "Viktor & Rolf",
        status: "buy-list",
        page: "spicebomb.html",
        topNotes: ["Vanilla" , "Tobacco"],
        middleNotes: ["Cinnamon" , "Cumin"],
        bottomNotes: ["Bourbon Whiskey" , "Saffron"],
        pros: ["Winter Staple" , "Excellent Longevity and Projection"],
        cons: ["Potentially Cloying"],
        occasions: ["Date Nights" , "Cold Weather"]
    },

    {
        name: "Tobacco Vanille",
        img: "images/tobacco.png",
        house: "Tom Ford",
        status: "owned",
        page: "TFTobacco.html",
        topNotes: ["Tobacco Leaf" , "Spicy notes"],
        middleNotes: ["Vanilla" , "Cacao" , "Tonka Bean" , "Tobacco Blossom"],
        bottomNotes: ["Dried Fruits" , "Woody Notes"],
        pros: ["Luxurious Scent" , "High-Quality Tobacco"],
        cons: ["Polarizing Scent" , "Difficult to Pull off"],
        occasions: ["Semi-formal Settings" , "Date Nights" , "Cold weather"]
    },

    {
        name: "Ultra Male",
        img: "images/JPG-ultraMale.png",
        house: "Jean Paul Gaultier",
        status: "owned",
        page: "ultraMale.html",
        topNotes: ["Pear" , "Lavender" , "Mint" , "Bergamot" , "Lemon"],
        middleNotes: ["Cinnamon" , "Clary Sage" , "Caraway"],
        bottomNotes: ["Black Vanilla Husk" , "Amber" , "patchouli" , "Cedar"],
        pros: ["Highly Attractive" , "Garners Compliments" , "Good Projection and Longevity"],
        cons: ["Could be Cloying to Some" , "Sharp Opening"],
        occasions: ["Clubbing" , "Date Nights" , "Casual Settings"]
    },

    {
        name: "Y EDP",
        img: "images/Y.png",
        house: "Yves Saint Laurent",
        status: "buy-list",
        page: "Y.html",
        topNotes: ["Apple" , "Ginger" , "Bergamot"],
        middleNotes: ["Sage" , "Juniper Berries" , "Geranium"],
        bottomNotes: ["Amberwood" , "Tonka Bean" , "Cedar" , "Vetiver" , "Olibanum"],
        pros: ["Versatile , Modern Scent" , "Compliment Getter" , "Polished blend of 'Blue' DNA"],
        cons: ["Potentially Cloying" , "Smells Sharp to some"],
        occasions: ["School/College" , "Work" , "Social Settings"]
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
                selectedImg.style.height = "300px";
                goToSelected.setAttribute("href" , selectedFragrance.page);
             }
            
    })

    
}

function generativeFunction(){
    topNotesDiv.textContent = fragrancesArray[2].topNotes.join(" - ");
displayedImg.setAttribute("src" , fragrancesArray[2].img);
displayedImg.style.height= "350px";
}

