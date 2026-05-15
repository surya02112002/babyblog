import{r as u,j as e,e as a,n as y,w as j,s as h,x as w,y as N,z as v,B as S,C as F,D as p,E as k,G as g,k as C,H as G,I,l as A,p as B}from"./index-Dcy6s8XU.js";import{f as P}from"./foodNutHero-BHIIPo69.js";const M=""+new URL("data4-Bgw9DXpI.png",import.meta.url).href,O=""+new URL("data5-BtEQWG71.png",import.meta.url).href,T=""+new URL("data7-8QNlp7E9.png",import.meta.url).href,z=""+new URL("data8-DHGrY1rb.png",import.meta.url).href,H=[{age:"0–6 months",title:"Milk Only Phase",desc:"Milk is primary Nutrition.",texture:"Only milk no solid food needed",image:M,color:"bg-brand-peach/40 border-brand-peach",heading:"Signs Baby Is NOT Ready for Solids Yet",ready:["Cannot sit with support","Tongue pushes food out","Cannot control head and neck","No interest in food"],foods:["Wait until 6 months for first bites"],avoid:["Honey","Cow’s milk","Salt","Sugar","Water"]},{age:"6–8 months",title:"Introducing Solids - Exploration and Fun",desc:"This is the starting solid stage. Baby begins to handle puree and more variety.",texture:"Smooth purees. Milk is still man source",image:O,color:"bg-brand-mint/40 border-brand-mint",heading:"Signs Baby Is Ready for Solids",ready:["Sits With Support"," Good Head & Neck Control"," Tongue-Thrust Reflex Is Gone"," Shows Interest in Food"," Brings Objects to Mouth"," Opens Mouth for Spoon"],foods:["Mashed vegetables (carrot, peas)","Mashed fruits (apple, pear)","Soft grains (rice, oats, ragi)","Lentil or dal mash","Yogurt (plain, unsweetened)"],avoid:[" Honey","Salt","Sugar","Cow’s milk","Nuts (whole)","Hard or chunky foods","Fried or spicy food"]},{age:"8–10 months",title:"More texture and variety - Growing Appetite",desc:"Babies learn to chew, self-feed, and enjoy a wider variety of foods.",texture:"Lumpy, mashed, soft finger foods. Milk intake decreases",image:z,color:"bg-blue-100 border-blue-200",heading:"Signs Baby Is Ready for Solids",ready:["Chewing Movements Appear","Picks Up Food (Pincer Grasp)","Swallows Soft Pieces Well","Attempts Self-Feeding"],foods:{"Vegetables (Soft & Chopped)":["Carrot","Broccoli","Potato","Pumpkin","Zucchini"],"Fruits (Soft & Bite-Sized)":["Banana","Steamed apple","Mango","Papaya","Pear"],"Grains & Carbs":["Soft rice","Oats","Pasta (small shapes)","Bread (soft pieces)","Idli, dosa pieces"],"Protein Foods":["Well-cooked lentils","Beans","Shredded chicken","Fish (boneless)","Scrambled egg"],"Dairy (Small Amounts)":["Plain yogurt (curd)","Paneer (soft, mashed)","Cheese (tiny pieces)"]},avoid:["Honey","Whole nuts","Popcorn","Hard fruits or vegetables","Sticky foods","Added salt or sugar","Fried and spicy foods"],textureGuide:{heading:"Texture Guide",moveFrom:"Mashed → chopped → soft finger foods",encourage:["Chewing","Self-feeding","Holding spoon"]}},{age:"10–12 months",title:"Nearing toddlerhood - family food transition stage",desc:"Babies learn to eat a wide variety of foods and become more independent eaters.",texture:"Soft chopped foods, Bite-sized pieces, Finger foods, Mixed textures",image:T,color:"bg-brand-yellow/40 border-brand-yellow",heading:"Signs Baby Is Ready for Solids",ready:["Reduced dependence on purees","Swallows texutred food well","Feeds self with help"," Shows Interest in family meals"],foods:{"Vegetables (Soft & Chopped)":["Carrot","Beans","Peas","Pumpkin","Broccoli"],"Fruits (Chopped or Sliced Soft)":["  Banana","Apple (steamed)","Mango","Papaya","Orange segments (no seeds)"],"Grains & Carbs":["Rice","Chapati (soft pieces)","Pasta","Oats","Bread"],"Protein Foods":[" Egg (fully cooked)","Fish (boneless)","Chicken (shredded)","Lentils and beans","Paneer / tofu"],"Dairy Foods":["Yogurt (curd)","Paneer","Cheese (small amounts)"]},avoid:[" Honey","Whole nuts and grapes","Hard raw vegetables","Popcorn","Sticky foods","Added salt or sugar","Fried and spicy foods"],textureGuide:{heading:"Important Tips for Parents",note:[" Offer soft family foods"," Cut food into bite-sized pieces"," Avoid choking hazards"," Always supervise meals"," Encourage cup drinking"]}}],E=()=>{const[s,i]=u.useState(null),[o,l]=u.useState(null);return e.jsx(e.Fragment,{children:e.jsxs("div",{className:"space-y-12 md:space-y-8",id:"feeding-guide",children:[e.jsxs("div",{className:"text-center mb-14",children:[e.jsxs("h2",{className:`\r
      font-heading \r
      text-2xl sm:text-3xl md:text-4xl \r
      font-extrabold \r
      text-gray-800\r
    `,children:["Age-by-Age"," ",e.jsxs("span",{className:"relative text-brand-accent",children:["Feeding Guide",e.jsx("span",{className:"absolute left-1/2 -bottom-2 w-14 h-1 bg-brand-accent/30 rounded-full -translate-x-1/2"})]})]}),e.jsx("p",{className:"mt-4 text-gray-600 max-w-xl mx-auto text-sm sm:text-base",children:"Simple, age-appropriate guidance to help you feed your baby safely and confidently at every stage."})]}),H.map((t,d)=>{const c=s===d;return e.jsxs(a.div,{initial:{opacity:0,y:30},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{duration:.5},className:`rounded-3xl border ${t.color}`,children:[e.jsxs("button",{onClick:()=>i(c?null:d),className:"w-full flex items-center justify-between p-6 md:p-8 text-left",children:[e.jsxs("div",{className:"flex items-center gap-4",children:[e.jsx("div",{className:"w-10 h-10 flex items-center justify-center rounded-xl bg-white shadow",children:e.jsx(y,{className:"text-gray-700"})}),e.jsxs("div",{children:[e.jsx("h3",{className:"font-heading text-lg font-bold text-gray-800",children:t.age}),e.jsx("p",{className:"text-sm text-gray-600",children:t.title})]})]}),e.jsx(a.span,{animate:{rotate:c?180:0},transition:{duration:.3},className:"text-xl text-gray-600",children:e.jsx(j,{})})]}),e.jsx(a.div,{initial:!1,animate:{height:c?"auto":0,opacity:c?1:0},transition:{duration:.4,ease:"easeInOut"},className:"overflow-hidden",children:e.jsx("div",{className:"px-6 md:px-8 pb-8",children:e.jsxs("div",{className:"grid md:grid-cols-3 gap-6",children:[e.jsxs("div",{children:[e.jsx("p",{className:"text-sm text-gray-600 mb-4",children:t.desc}),e.jsx("p",{className:"text-xs uppercase text-gray-500 mb-1",children:"Texture"}),e.jsx("p",{className:"text-sm italic text-gray-700",children:t.texture}),e.jsx("div",{className:"mt-6 flex justify-center md:justify-start",children:e.jsx("img",{src:t.image,alt:`${t.age} food guide`,className:`
      ${d===0?"w-20":"w-36"}
      max-w-xs sm:max-w-sm md:max-w-md
      object-contain
      transition-all duration-300
    `})})]}),e.jsxs("div",{className:"bg-white rounded-2xl p-5 shadow-soft",children:[e.jsxs("h4",{className:"flex items-center gap-2 text-sm font-semibold mb-4 text-gray-800",children:[e.jsx(h,{className:"text-green-500"}),t.heading]}),e.jsx("ul",{className:"space-y-2 text-sm text-gray-600 mb-4",children:t.ready.map((n,r)=>e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"w-2 h-2 mt-2 rounded-full bg-green-400"}),n]},r))}),t.textureGuide&&e.jsxs("div",{className:"bg-white rounded-2xl p-5 shadow-soft border border-blue-100",children:[e.jsxs("h4",{className:"text-sm font-semibold mb-3 text-blue-700 flex items-center gap-2",children:["🧩 ",t.textureGuide.heading||"Texture Guide"]}),t.textureGuide.moveFrom&&e.jsxs("p",{className:"text-sm text-gray-600 mb-4",children:[e.jsx("span",{className:"font-medium text-gray-800",children:"Move from:"})," ",t.textureGuide.moveFrom]}),Array.isArray(t.textureGuide.encourage)&&e.jsxs(e.Fragment,{children:[e.jsx("p",{className:"text-sm font-medium text-gray-800 mb-2",children:"Encourage:"}),e.jsx("ul",{className:"flex flex-wrap gap-2",children:t.textureGuide.encourage.map((n,r)=>e.jsx("li",{className:"px-3 py-1 text-xs rounded-full bg-blue-50 text-blue-700",children:n},r))})]}),Array.isArray(t.textureGuide.note)&&e.jsx("ul",{className:"flex flex-wrap gap-2",children:t.textureGuide.note.map((n,r)=>e.jsx("li",{className:"px-3 py-1 text-xs rounded-full bg-blue-50 text-blue-700",children:n},r))})]})]}),e.jsxs("div",{className:"flex flex-col gap-4",children:[e.jsxs("div",{className:"bg-white rounded-2xl p-5 shadow-soft",children:[e.jsx("h4",{className:"text-sm font-semibold mb-3 text-gray-800",children:"Foods to Try"}),Array.isArray(t.foods)&&e.jsx("div",{className:"flex flex-wrap gap-2",children:t.foods.map((n,r)=>e.jsx("span",{className:"px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs",children:n},r))}),!Array.isArray(t.foods)&&e.jsx("div",{className:"space-y-3",children:Object.entries(t.foods).map(([n,r],m)=>{const x=o===m;return e.jsxs("div",{className:"border rounded-xl overflow-hidden",children:[e.jsxs("button",{onClick:()=>l(x?null:m),className:"w-full flex items-center justify-between px-4 py-3 text-sm font-medium text-gray-800 bg-gray-50 hover:bg-gray-100 transition",children:[n,e.jsx(a.span,{animate:{rotate:x?180:0},transition:{duration:.3},className:"text-gray-500",children:"▼"})]}),e.jsx(a.div,{initial:!1,animate:{height:x?"auto":0,opacity:x?1:0},transition:{duration:.3},className:"overflow-hidden",children:e.jsx("div",{className:"p-4 flex flex-wrap gap-2",children:r.map((f,b)=>e.jsx("span",{className:"px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs",children:f},b))})})]},m)})})]}),e.jsxs("div",{className:"bg-white rounded-2xl p-5 shadow-soft",children:[e.jsxs("h4",{className:"flex items-center gap-2 text-sm font-semibold mb-3 text-red-500",children:[e.jsx(w,{}),"Avoid"]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:t.avoid.map((n,r)=>e.jsx("span",{className:"px-3 py-1 rounded-full bg-red-50 text-red-600 text-xs",children:n},r))})]})]})]})})})]},d)})]})})},R={peanut:e.jsx(p,{}),leaf:e.jsx(p,{}),egg:e.jsx(F,{}),milk:e.jsx(S,{}),fish:e.jsx(v,{}),wheat:e.jsx(N,{})},L=[{title:"Peanuts",desc:"Introduce early (4–6 months) in smooth butter form mixed into purées.",icon:"peanut"},{title:"Tree Nuts",desc:"Nut butters can be thinned and mixed into foods.",icon:"leaf"},{title:"Eggs",desc:"Start with well-cooked eggs; scrambled is easiest.",icon:"egg"},{title:"Dairy",desc:"Yogurt and cheese OK. Avoid cow’s milk as a drink until 12 months.",icon:"milk"},{title:"Fish",desc:"Low-mercury fish like salmon are great for brain development.",icon:"fish"},{title:"Wheat",desc:"Can introduce in cereals, pasta, and soft breads.",icon:"wheat"}],W=()=>e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-20",id:"allergen-guide",children:[e.jsxs("div",{className:"text-center mb-14",children:[e.jsxs("h2",{className:`\r
      font-heading \r
      text-2xl sm:text-3xl md:text-4xl \r
      font-extrabold \r
      text-gray-800\r
    `,children:["Allergen"," ",e.jsxs("span",{className:"relative text-brand-accent",children:["Introduction Guide",e.jsx("span",{className:"absolute left-1/2 -bottom-2 w-16 h-1 bg-brand-accent/30 rounded-full -translate-x-1/2"})]})]}),e.jsx("p",{className:"mt-4 text-gray-600 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed",children:"Early introduction of common allergens may reduce allergy risk. Introduce one at a time and wait 3–5 days before trying another."})]}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6",children:L.map((s,i)=>e.jsxs(a.div,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{delay:i*.05},className:`\r
          bg-white \r
          rounded-2xl \r
          p-6 \r
          shadow-soft \r
          hover:shadow-md \r
          transition\r
        `,children:[e.jsx("div",{className:`\r
          w-10 h-10 \r
          flex items-center justify-center \r
          rounded-full \r
          bg-brand-peach/40 \r
          text-brand-accent \r
          mb-4\r
        `,children:R[s.icon]}),e.jsx("h3",{className:"font-heading text-base font-semibold text-gray-800 mb-2",children:s.title}),e.jsx("p",{className:"text-sm text-gray-600 leading-relaxed",children:s.desc})]},i))})]}),D={shield:e.jsx(G,{}),apple:e.jsx(C,{}),heart:e.jsx(g,{}),chef:e.jsx(k,{})},U=[{title:"Iron is Essential",desc:"Babies need iron-rich foods by 6 months. Include fortified cereals, meats, and legumes.",icon:"shield"},{title:"Variety Matters",desc:"Offer a rainbow of fruits and vegetables to ensure diverse nutrients.",icon:"apple"},{title:"Healthy Fats",desc:"Include avocado, olive oil, and fatty fish for brain development.",icon:"heart"},{title:"No Added Salt or Sugar",desc:"Baby’s kidneys can't handle excess salt. Natural flavors are enough.",icon:"chef"}],V=()=>e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-20",id:"nutrition-tips",children:[e.jsx("div",{className:"text-center mb-14",children:e.jsxs("h2",{className:`\r
      font-heading \r
      text-2xl sm:text-3xl md:text-4xl \r
      font-extrabold \r
      text-gray-800\r
    `,children:["Nutrition"," ",e.jsxs("span",{className:"relative text-brand-accent",children:["Tips",e.jsx("span",{className:"absolute left-1/2 -bottom-2 w-12 h-1 bg-brand-accent/30 rounded-full -translate-x-1/2"})]})]})}),e.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-6",children:U.map((s,i)=>e.jsxs(a.div,{initial:{opacity:0,y:20},whileInView:{opacity:1,y:0},viewport:{once:!0},transition:{delay:i*.05},className:`\r
  rounded-2xl \r
  p-6 \r
  bg-gradient-to-br \r
  from-[#fffaf5] \r
  to-[#fdf3ea]\r
  border border-orange-100/40\r
  shadow-sm\r
  hover:shadow-md\r
  transition\r
`,children:[e.jsx("div",{className:`\r
          w-10 h-10 \r
          flex items-center justify-center \r
          rounded-xl \r
          bg-white \r
          text-gray-700 \r
          mb-4\r
        `,children:D[s.icon]}),e.jsx("h3",{className:"font-heading text-base font-semibold text-gray-800 mb-2",children:s.title}),e.jsx("p",{className:"text-sm text-gray-600 leading-relaxed",children:s.desc})]},i))})]}),Y=""+new URL("popup-CBza91SM.png",import.meta.url).href,$=()=>{const s=l=>{const t=document.getElementById(l);t&&t.scrollIntoView({behavior:"smooth",block:"start"})},[i,o]=u.useState(!1);return e.jsx(e.Fragment,{children:e.jsx("section",{className:"relative overflow-hidden bg-gradient-to-br from-brand-peach/60 via-brand-base to-brand-mint/60",children:e.jsx("div",{className:"max-w-6xl mx-auto px-4 py-20 relative z-10",children:e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-8 items-center",children:[e.jsx("div",{className:"max-w-2xl",children:e.jsxs(a.div,{initial:{opacity:0,y:24},animate:{opacity:1,y:0},transition:{duration:.6},className:"relative",children:[e.jsx("div",{className:"absolute -top-16 -left-24 w-64 h-64 bg-brand-peach/40 rounded-full blur-3xl -z-10"}),e.jsx("div",{className:"absolute top-20 left-40 w-56 h-56 bg-brand-mint/30 rounded-full blur-3xl -z-10"}),e.jsxs(a.h1,{initial:{opacity:0,y:18},animate:{opacity:1,y:0},transition:{delay:.15,duration:.6},className:"font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-800 leading-[1.25] sm:leading-[1.2] md:leading-[1.15] mb-4",children:["Age Based Food"," ",e.jsxs("span",{className:"relative text-brand-accent",children:["Guide",e.jsx("span",{className:"absolute left-0 -bottom-2 w-20 h-1 bg-brand-accent/30 rounded-full"})]})]}),e.jsx(a.p,{initial:{opacity:0,y:18},animate:{opacity:1,y:0},transition:{delay:.25,duration:.6},className:"text-gray-600 max-w-xl text-sm sm:text-base leading-relaxed",children:"Simple, age-wise guidance to help parents introduce the right foods safely and confidently at every stage of their baby’s growth."})]})}),e.jsxs(a.div,{initial:{opacity:0,y:40},animate:{opacity:1,y:0},transition:{delay:.3,duration:.6},className:"relative flex justify-center items-center mt-12 md:mt-0",children:[e.jsx("div",{className:"absolute w-72 h-72 sm:w-96 sm:h-96 bg-brand-mint/20 rounded-full blur-3xl"}),e.jsxs("div",{onClick:()=>o(!0),className:"relative cursor-pointer flex justify-center",children:[e.jsx(a.img,{src:P,alt:"Baby Food Guide",animate:{y:[0,-12,0]},transition:{duration:6,repeat:1/0},className:"w-52 sm:w-64 md:w-80 relative z-10 drop-shadow-2xl"}),e.jsx(a.div,{animate:{y:[0,-6,0],opacity:[.6,1,.6]},transition:{duration:2,repeat:1/0},className:`\r
      absolute \r
      -top-6 sm:-top-8 md:-top-10\r
      left-1/2 -translate-x-1/2\r
      \r
      bg-white\r
      text-gray-700\r
      \r
      px-4 py-2\r
      sm:px-5 sm:py-2.5\r
      \r
      rounded-full\r
      shadow-lg\r
      \r
      text-xs sm:text-sm md:text-base\r
      font-medium\r
      \r
      flex items-center gap-2\r
      \r
      before:content-['']\r
      before:absolute\r
      before:-bottom-2\r
      before:left-1/2\r
      before:-translate-x-1/2\r
      before:w-4 before:h-4\r
      before:bg-white\r
      before:rounded-sm\r
      before:rotate-45\r
    `,children:"☁️ Feed Me"})]}),e.jsxs("div",{className:"absolute inset-0 flex items-center justify-center",children:[e.jsxs(a.div,{animate:{y:[0,-8,0]},transition:{duration:3,repeat:1/0},onClick:()=>s("allergen-guide"),className:"absolute top-6 left-2 sm:left-6 bg-white/80 backdrop-blur px-3 py-2 rounded-xl shadow-lg text-xs flex items-center gap-2 z-20 cursor-pointer",children:[e.jsx(h,{className:"text-emerald-500"}),"Allergen Guide"]}),e.jsxs(a.div,{animate:{y:[0,-10,0]},transition:{duration:4,repeat:1/0},onClick:()=>s("nutrition-tips"),className:"absolute top-24 right-2 sm:right-6 bg-white/80 backdrop-blur px-3 py-2 rounded-xl shadow-lg text-xs flex items-center gap-2 z-20 cursor-pointer",children:[e.jsx(I,{className:"text-blue-500"}),"Nutrition Tips"]}),e.jsxs(a.div,{animate:{y:[0,-6,0]},transition:{duration:3.5,repeat:1/0},onClick:()=>s("feeding-guide"),className:"absolute bottom-12 left-2 sm:left-10 bg-white/80 backdrop-blur px-3 py-2 rounded-xl shadow-lg text-xs flex items-center gap-2 z-20 cursor-pointer",children:[e.jsx(g,{className:"text-pink-500"}),"Feeding Guide"]}),e.jsxs(a.div,{animate:{y:[0,-7,0]},transition:{duration:4.5,repeat:1/0},onClick:()=>s("feeding-guide"),className:"absolute bottom-6 right-2 sm:right-12 bg-white/80 backdrop-blur px-3 py-2 rounded-xl shadow-lg text-xs flex items-center gap-2 z-20 cursor-pointer",children:[e.jsx(A,{className:"text-orange-500"}),"Age Timeline"]})]}),i&&e.jsx(a.div,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},onClick:()=>o(!1),className:`\r
              fixed inset-0 z-50\r
              bg-black/60 backdrop-blur\r
              flex items-center justify-center\r
              px-4 mt-16\r
            `,children:e.jsxs(a.div,{initial:{scale:.9},animate:{scale:1},transition:{duration:.3},onClick:l=>l.stopPropagation(),className:`\r
                relative\r
                bg-white rounded-2xl\r
                p-4\r
                max-w-3xl w-full\r
              `,children:[e.jsx("button",{onClick:()=>o(!1),className:`\r
                  absolute top-3 right-3\r
                  bg-white shadow\r
                  rounded-full p-2\r
                  hover:bg-gray-100\r
                `,children:e.jsx(B,{className:"text-xl text-gray-700"})}),e.jsx("img",{src:Y,alt:"Food Guide Preview",className:`\r
                  w-full\r
                  max-h-[80vh]\r
                  object-contain\r
                  rounded-xl\r
                `})]})})]})]})})})})},K=()=>e.jsxs(e.Fragment,{children:[e.jsx($,{}),e.jsxs("section",{className:"max-w-6xl mx-auto px-4 py-20",children:[e.jsx(E,{}),e.jsx(W,{}),e.jsx(V,{})]})]});export{K as default};
