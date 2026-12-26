// film times in seconds
export const T={row:.25,v1:1.1,stop:4.75,s1:0,s2:5.7,v2:5.9,s3:9.1,v3:9.3,s4:12.75,v4:13.0,laa:17.1,s5:21.6,v5:21.75,guide:25.7,line:31.5,v6:999,ta:37.0,v31:37.2,v32:39.4,arun:38.5,tb:42.8,v33:43.0,aleap:43.2,tc:47.2,v34:47.4,along:47.6,td:52.4,v35:52.7,abed:52.5,s55:57.4,v65:57.65,run:57.95,s6:65.6,v7:65.8,arrive:67.0,choir:69.7,v8:75.7,s7:79.2,v9:79.4,s8:82.9,v10:83.1,s9:88.7,v11:89.0,end:0};
T.end=T.choir+27.6;
export const VO=[[ 'v1',.08,4.2],['v2',4.38,7.4],['v3',48.1,51.14],['v4',10.78,14.8],['v5',15.1,18.95],['v7',21.82,26.05],['v8',26.22,29.25],['v9',29.4,32.6],['v10',32.7,38.0],['v11',38.18,41.0],['v65',41.4,47.46],['v31',51.52,53.6],['v32',53.98,55.85],['v33',56.0,58.12],['v34',58.26,60.86],['v35',60.9,64.4]];
export const CAP=[
 {a:T.v1,b:T.s2-.05,lines:[['You sing in the shower.'],['Then someone walks in, and you stop.',T.v1+1.6]]},
 {a:T.v2,b:T.s3-.05,lines:[['On your own, it’s hard to know if you’re even in tune.']]},
 {a:T.v3,b:T.s4-.05,lines:[['Choirbird is a game that trains your singing voice.']]},
 {a:T.v4,b:T.s5-.05,n:1,lines:[['Hum, and the bird flies.'],['Higher voice, higher bird.',T.v4+2.3]]},
 {a:T.v5,b:T.ta-.05,n:2,cls:'up',lines:[['Follow a song.'],['Hear a line, and sing it back.',T.v5+1.7]]},
 {a:T.v31,b:T.v32-.05,n:3,cls:'up',lines:[['Every flight is practice.']]},
 {a:T.v32,b:T.tb-.05,n:3,cls:'up',lines:[['Quick runs, for agility.']]},
 {a:T.v33,b:T.tc-.05,n:3,cls:'up',lines:[['Big leaps, for range.']]},
 {a:T.v34,b:T.td-.05,n:3,cls:'up',lines:[['One long note, for breath.']]},
 {a:T.v35,b:T.s55-.05,lines:[['See yourself improve.',T.v35+1.6]]},
 {a:T.v65,b:T.s6-.05,n:4,cls:'up',lines:[['Or just play.'],['Find all 25 birds, and see how far you get.',T.v65+2.75]]},
 {a:T.v7,b:T.v8-.1,n:5,lines:[['Seven more birds arrive.'],['They sing the whole song.',T.v7+2.6]]},
 {a:T.v8,b:T.s7-.05,n:5,lines:[['Every voice is built from yours.']]},
];
