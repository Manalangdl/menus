import React from 'react'
import Pick from './Pick'

// importing the images
import sushiVistaImg from './top-picks-imgs/sushi-vista.png';
import katsuImg from './top-picks-imgs/katsu.png';
import dumplingImg from './top-picks-imgs/dumpling.png';
import mofongoImg from './top-picks-imgs/mofongo.png';
import quesadillaImg from './top-picks-imgs/quesadilla.png';
import tacoImg from './top-picks-imgs/taco.png';
import pizzaImg from './top-picks-imgs/pizza.png';
import lasagnaImg from './top-picks-imgs/lasagna.png';
import pastaNoodleImg from './top-picks-imgs/pasta-noodle.png';
import lizardsImg from './top-picks-imgs/lizards.png';
import zestoImg from './top-picks-imgs/zesto.png';
import friendlysImg from './top-picks-imgs/friendlys.png';
import bentoImg from './top-picks-imgs/bento.png';
import grouchosImg from './top-picks-imgs/grouchos.png';
import macksImg from './top-picks-imgs/macks.png';


const recs = {
    "Asian": [
        {
            "name": "M Vista",
            "link": "https://miyos.com/menu/#specialrolls",
            "src": sushiVistaImg
        },
        {
            "name": "Inakaya",
            "link": "https://inakayasushi.com/menu",
            "src": katsuImg
        },
        {
            "name": "Sun Ming",
            "link": "https://order.mealkeyway.com/customer/release/index?mid=356a5864386e39736e64533966556a465252693230513d3d#/main",
            "src": dumplingImg
        }
    ],
    "Latino": [
        {
            "name": "A Fuego 787",
            "link": "https://www.grubhub.com/restaurant/a-fuego-787-7720-claudia-dr-columbia/10599792",
            "src": mofongoImg
        },
        {
            "name": "Taquería Jalisco",
            "link": "https://taqueria-jalisco-restaurant-columbia.pressupeats.com/#menu",
            "src": quesadillaImg
        },
        {
            "name": "El Puebla",
            "link": "https://www.restaurantji.com/sc/columbia/tacos-el-puebla-/gallery/menu/#id=RkRyhObOQn.jpg",
            "src": tacoImg
        }
    ],
    "Italian": [
        {
            "name": "Villa Tronco",
            "link": "https://villatronco.com/columbia-columbia-sc-villa-tronco-food-menu",
            "src": pizzaImg
        },
        {
            "name": "Travinia",
            "link": "https://www.traviniacolumbia.com/menu",
            "src": lasagnaImg
        },
        {
            "name": "Madrigal",
            "link": "https://madrigalcafe.com/",
            "src": pastaNoodleImg
        }
    ],
    "Southern": [
        {
            "name": "Lizard's Thicket",
            "link": "https://www.lizardsthicket.com/food-menus/",
            "src": lizardsImg
        },
        {
            "name": "Zesto",
            "link": "https://zestowestcolumbia.com/menu",
            "src": zestoImg
        },
        {
            "name": "Mr. Friendly's",
            "link": "https://mrfriendlys.com/",
            "src": friendlysImg
        }
    ],
    "Budget": [
        {
            "name": "FuruSato Bento",
            "link": "https://orderfurusato.com/menu",
            "src": bentoImg
        },
        {
            "name": "Groucho's Deli",
            "link": "https://www.grouchos.com/menu?_gl=1*v1mopk*_gcl_au*MTk1OTQyMDkxNC4xNzkxMTgwMTgw*_ga*MTc2MDA4MDc4Mi4xNzkxMTgwMTgw*_ga_HTYV1GXBSB*czE3OTExODAxNzkkbzEkZzAkdDE3OTExODAxNzkkajYwJGwwJGg1ODgxMzQ1MzU.",
            "src": grouchosImg
        },
        {
            "name": "Mack's Cash Grocery",
            "link": "https://macks-cash-grocery.localoria.com/full-menu",
            "src": macksImg
        }
    ]
};

const PickSection = (props) => {
    
    return (
        <>
            <h2>{props.name} cuisine</h2>
            <div className='food-grid'>
            
            
            
                <Pick name = {recs[props.name][0]["name"]} src = {recs[props.name][0]["src"]} link = {recs[props.name][0]["link"]}/>
                <Pick name = {recs[props.name][1]["name"]} src = {recs[props.name][1]["src"]} link = {recs[props.name][1]["link"]}/>
                <Pick name = {recs[props.name][2]["name"]} src = {recs[props.name][2]["src"]} link = {recs[props.name][2]["link"]}/>
            </div>
        </>
    )
}

export default PickSection