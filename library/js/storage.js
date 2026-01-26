(function (lib, img, cjs, ss) {

var p; // shortcut to reference prototypes
lib.webFontTxtFilters = {}; 
var rect; // used to reference frame bounds

// library properties:
lib.properties = {
	width: 800,
	height: 600,
	fps: 32,
	color: "#FFFFFF",
	opacity: 1.00,
	webfonts: {},
	manifest: [
		{src:"library/images/storage_atlas_.png", id:"storage_atlas_"},
		{src:"library/images/storage_atlas_2.png", id:"storage_atlas_2"},
		{src:"library/images/storage_atlas_3.png", id:"storage_atlas_3"},
		{src:"library/images/storage_atlas_4.png", id:"storage_atlas_4"},
		{src:"library/images/storage_atlas_5.png", id:"storage_atlas_5"},
		{src:"library/images/storage_atlas_6.png", id:"storage_atlas_6"},
		{src:"library/images/storage_atlas_7.png", id:"storage_atlas_7"},
		{src:"library/images/storage_atlas_8.png", id:"storage_atlas_8"},
		{src:"library/images/storage_atlas_9.png", id:"storage_atlas_9"},
		{src:"library/images/storage_atlas_10.png", id:"storage_atlas_10"},
		{src:"library/images/storage_atlas_11.png", id:"storage_atlas_11"},
		{src:"library/images/storage_atlas_12.png", id:"storage_atlas_12"},
		{src:"library/images/storage_atlas_13.png", id:"storage_atlas_13"},
		{src:"library/images/storage_atlas_14.png", id:"storage_atlas_14"},
		{src:"library/images/storage_atlas_15.png", id:"storage_atlas_15"},
		{src:"library/images/storage_atlas_16.png", id:"storage_atlas_16"},
		{src:"library/images/storage_atlas_17.png", id:"storage_atlas_17"},
		{src:"library/images/storage_atlas_18.png", id:"storage_atlas_18"},
		{src:"library/images/storage_atlas_19.png", id:"storage_atlas_19"}
	]
};



lib.ssMetadata = [
		{name:"storage_atlas_", frames: [[0,602,1200,600],[0,0,1200,600]]},
		{name:"storage_atlas_2", frames: [[0,0,1200,600],[0,602,1200,600]]},
		{name:"storage_atlas_3", frames: [[0,602,1200,600],[0,0,1200,600]]},
		{name:"storage_atlas_4", frames: [[0,602,1200,600],[0,0,1200,600]]},
		{name:"storage_atlas_5", frames: [[0,0,1200,600]]},
		{name:"storage_atlas_6", frames: [[0,0,651,823],[653,0,568,810]]},
		{name:"storage_atlas_7", frames: [[477,602,617,576],[477,0,600,600],[0,0,475,851]]},
		{name:"storage_atlas_8", frames: [[437,370,452,694],[0,370,435,736],[0,0,948,368]]},
		{name:"storage_atlas_9", frames: [[0,562,431,647],[433,562,409,661],[0,0,560,560],[562,0,560,560],[844,562,440,600]]},
		{name:"storage_atlas_10", frames: [[791,0,441,553],[421,0,368,677],[0,0,419,629],[791,555,352,682]]},
		{name:"storage_atlas_11", frames: [[526,202,360,555],[526,759,441,416],[0,202,432,519],[0,723,524,397],[0,0,1200,200],[888,202,387,484]]},
		{name:"storage_atlas_12", frames: [[784,744,390,360],[402,0,500,300],[0,402,347,413],[0,0,400,400],[402,302,380,380],[904,0,380,380],[0,817,390,360],[392,684,390,360],[784,382,390,360]]},
		{name:"storage_atlas_13", frames: [[871,757,380,260],[784,362,347,393],[0,724,261,409],[263,724,284,372],[549,757,320,318],[0,362,390,360],[784,0,390,360],[392,0,390,360],[392,362,390,360],[0,0,390,360]]},
		{name:"storage_atlas_14", frames: [[564,857,200,300],[1060,802,200,300],[0,0,186,483],[564,563,219,292],[1119,293,145,410],[785,802,273,220],[564,282,281,279],[1034,0,261,291],[282,564,280,280],[470,0,280,280],[282,282,280,280],[282,846,280,280],[0,767,280,280],[0,485,280,280],[188,0,280,280],[752,0,280,280],[0,1049,261,242],[847,293,270,255],[847,550,265,250],[766,1024,284,202]]},
		{name:"storage_atlas_15", frames: [[186,0,220,220],[0,560,220,220],[208,222,220,220],[408,0,220,220],[0,1004,220,220],[0,782,220,220],[0,302,206,256],[0,0,184,300],[852,0,220,220],[1074,0,220,220],[222,444,220,220],[630,0,220,220],[222,666,220,220],[430,222,220,220],[222,888,220,220],[444,444,220,220],[444,666,220,220],[444,888,220,220],[652,222,220,220],[666,444,220,220],[874,222,220,220],[888,444,220,220],[666,1090,230,210],[898,878,230,210],[898,1090,230,210],[666,878,230,210],[666,666,230,210],[898,666,230,210]]},
		{name:"storage_atlas_16", frames: [[0,0,230,210],[232,0,230,210],[464,0,230,210],[464,212,230,210],[0,212,230,210],[696,0,230,210],[0,848,230,210],[928,0,230,210],[0,424,230,210],[696,212,230,210],[0,636,230,210],[0,1060,230,210],[232,212,230,210],[232,848,230,210],[696,424,230,210],[928,424,230,210],[696,1060,230,210],[928,212,230,210],[464,636,230,210],[696,848,230,210],[464,848,230,210],[928,636,230,210],[232,1060,230,210],[464,424,230,210],[232,636,230,210],[464,1060,230,210],[232,424,230,210],[696,636,230,210],[928,848,240,180],[928,1030,240,180]]},
		{name:"storage_atlas_17", frames: [[914,685,190,190],[918,877,190,190],[726,685,186,195],[1023,444,220,160],[918,1069,190,190],[1110,796,184,189],[1106,606,186,188],[726,1074,190,190],[1023,192,141,250],[1023,0,190,190],[726,882,190,190],[726,548,295,135],[726,0,295,135],[726,137,295,135],[726,274,295,135],[726,411,295,135],[242,728,240,180],[484,546,240,180],[0,1092,240,180],[242,1092,240,180],[0,910,240,180],[0,364,240,180],[0,0,240,180],[0,546,240,180],[0,182,240,180],[242,546,240,180],[484,0,240,180],[242,0,240,180],[484,182,240,180],[484,728,240,180],[242,182,240,180],[484,364,240,180],[242,910,240,180],[0,728,240,180],[484,910,240,180],[242,364,240,180],[484,1092,240,180]]},
		{name:"storage_atlas_18", frames: [[0,443,180,180],[162,625,184,137],[1144,0,84,316],[182,443,180,180],[0,0,255,136],[832,0,147,208],[578,0,252,128],[246,800,208,114],[1002,893,277,75],[0,1195,276,75],[559,425,180,180],[856,210,248,119],[1002,811,280,80],[196,255,179,186],[833,708,164,146],[981,0,161,182],[377,255,195,168],[856,331,340,80],[0,787,150,142],[0,138,194,178],[578,130,187,171],[929,413,187,132],[741,415,186,159],[0,625,160,160],[0,318,180,120],[428,1064,155,135],[257,0,137,253],[396,0,180,180],[377,425,180,180],[865,1196,278,74],[585,1120,278,74],[865,1120,278,74],[585,1196,278,74],[278,1201,278,74],[539,708,292,82],[364,607,440,60],[610,932,180,130],[974,988,180,130],[428,932,180,130],[246,916,180,130],[999,679,180,130],[999,547,180,130],[0,1063,180,130],[792,988,180,130],[820,856,180,130],[246,1048,180,130],[638,792,180,130],[1118,413,180,130],[456,800,180,130],[162,764,82,297],[574,303,280,110],[348,669,189,129],[806,576,191,130]]},
		{name:"storage_atlas_19", frames: [[1287,0,13,59],[1286,231,8,66],[1235,756,62,132],[1225,117,66,112],[274,242,84,106],[1042,249,120,120],[1164,249,120,120],[761,277,120,120],[955,96,68,10],[899,96,54,15],[1127,371,143,100],[757,0,140,133],[280,0,85,240],[635,0,120,166],[509,689,271,36],[306,623,100,100],[783,587,100,100],[885,617,100,100],[204,623,100,100],[681,587,100,100],[0,609,100,100],[102,623,100,100],[579,587,100,100],[336,995,81,56],[883,277,120,120],[647,985,112,42],[1287,61,11,11],[899,0,192,94],[81,809,82,108],[447,587,130,78],[733,399,162,83],[367,0,266,76],[367,78,214,74],[899,117,205,75],[367,154,209,72],[546,985,99,48],[578,168,280,53],[761,223,90,50],[868,843,90,50],[489,305,120,120],[611,305,120,120],[0,366,120,120],[1005,371,120,120],[757,135,54,30],[682,427,48,48],[168,307,48,48],[0,488,107,57],[573,427,107,57],[396,427,175,76],[218,1029,63,41],[1042,194,55,44],[0,158,176,84],[1171,685,56,79],[1089,657,80,124],[274,350,120,120],[1015,493,180,60],[347,505,180,60],[529,525,180,60],[711,525,180,60],[893,555,180,60],[0,547,180,60],[751,727,220,30],[689,1029,40,40],[1093,0,154,115],[368,811,123,68],[493,811,123,68],[243,811,123,68],[1093,825,123,68],[618,843,123,68],[743,843,123,68],[968,825,123,68],[1025,998,25,111],[138,999,25,111],[165,999,25,111],[891,1019,25,111],[0,1024,25,111],[918,1019,25,111],[0,76,220,80],[1249,0,36,89],[298,963,36,137],[238,472,107,106],[27,1024,40,55],[647,1029,40,43],[1287,74,10,11],[0,928,69,94],[775,937,100,73],[486,1005,57,60],[408,667,99,100],[860,135,23,38],[583,130,31,31],[583,78,50,50],[178,158,40,147],[1197,473,50,210],[222,76,50,297],[1094,1033,40,40],[1136,1033,40,40],[1052,1033,40,40],[336,1053,40,40],[587,1035,40,40],[1178,1033,40,40],[69,1068,40,40],[1220,1033,40,40],[486,1067,40,40],[545,1035,40,40],[195,927,21,291],[860,194,180,81],[578,223,181,80],[0,244,120,120],[877,937,80,80],[897,399,100,80],[243,881,100,80],[182,580,263,41],[489,228,78,64],[1059,967,78,64],[1139,967,78,64],[1219,967,78,64],[396,350,78,64],[218,963,78,64],[0,0,278,74],[242,725,123,42],[345,923,112,70],[81,927,112,70],[1070,895,112,70],[1184,895,112,70],[547,913,112,70],[661,913,112,70],[419,1005,65,66],[761,1012,65,65],[959,998,64,70],[828,1019,61,68],[71,999,65,67],[168,375,68,170],[367,228,120,120],[1075,555,100,100],[122,244,44,282],[1249,473,34,281],[573,493,440,30],[751,759,240,40],[0,767,240,40],[242,769,240,40],[509,727,240,40],[993,783,240,40],[484,769,240,40],[0,725,240,40],[726,801,240,40],[868,895,200,40],[345,881,200,40],[165,811,76,114],[1106,117,117,130],[0,809,79,117],[459,923,85,80],[987,657,100,100],[959,937,98,59]]}
];


lib.webfontAvailable = function(family) { 
	lib.properties.webfonts[family] = true;
	var txtFilters = lib.webFontTxtFilters && lib.webFontTxtFilters[family] || [];
	for(var f = 0; f < txtFilters.length; ++f) {
		txtFilters[f].updateCache();
	}
};
// symbols:



(lib.again_1_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.animation_for_pointer_1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.arr1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.arr2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.background_1_img = function() {
	this.spriteSheet = ss["storage_atlas_"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_2_img = function() {
	this.spriteSheet = ss["storage_atlas_"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.background_3_img = function() {
	this.spriteSheet = ss["storage_atlas_2"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_4_img = function() {
	this.spriteSheet = ss["storage_atlas_3"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.background_5_img = function() {
	this.spriteSheet = ss["storage_atlas_2"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.background_6_img = function() {
	this.spriteSheet = ss["storage_atlas_3"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.bag1 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.bag2 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.bag3 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.banner_1_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.banner_2_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.banner_play_1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.banner_play_2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.beads_1_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.beads_2_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.beads_3_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.beads_4_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.beads_5_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.beads_6_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.bg_large_buttons_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.bg_small_buttons_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.bg_title_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.blik1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.blik3_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.blondie_makeup_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.body1 = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.body2_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.body3_img = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.bottom1 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.bottom2 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.bottom3_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.bottom4 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.bottom5 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.bottom6 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.brows_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.check_1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.check_2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.check_3_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.check_4_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.check_5_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.check_6_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.check_7_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.check_8_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.clock_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.copyright_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.corner_filters_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.cracks_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.credits_1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.creme2_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.creme3_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.curtain_1_img = function() {
	this.spriteSheet = ss["storage_atlas_4"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.curtain_2_img = function() {
	this.spriteSheet = ss["storage_atlas_5"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.curtain_3_img = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.dot_background_img = function() {
	this.spriteSheet = ss["storage_atlas_4"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.dot_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.dress1 = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.dress2 = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.dress3 = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.dress4 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.dress5 = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.dress6 = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.drops1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.drops2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.drops3_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.drops4_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.earrings1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.earrings2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.earrings3_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(32);
}).prototype = p = new cjs.Sprite();



(lib.earrings4_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.earrings5_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(33);
}).prototype = p = new cjs.Sprite();



(lib.earrings6_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(34);
}).prototype = p = new cjs.Sprite();



(lib.earrings_1_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.earrings_2_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.earrings_3_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.earrings_4_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.earrings_5_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.earrings_6_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.eyebag_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(35);
}).prototype = p = new cjs.Sprite();



(lib.eyes1 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.eyes2 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.eyes3 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(36);
}).prototype = p = new cjs.Sprite();



(lib.facebook_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.filters_bg_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.filters_exit_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(37);
}).prototype = p = new cjs.Sprite();



(lib.filters_open_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(38);
}).prototype = p = new cjs.Sprite();



(lib.forh_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.free_games_1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(39);
}).prototype = p = new cjs.Sprite();



(lib.free_games_2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(40);
}).prototype = p = new cjs.Sprite();



(lib.fringe1 = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.fringe2 = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.fringe3 = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.fringe4 = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.fringe5 = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.fringe6 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.fringe7 = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.fringe8 = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.fringe_makeup = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.full_screen_1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(41);
}).prototype = p = new cjs.Sprite();



(lib.full_screen_2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(42);
}).prototype = p = new cjs.Sprite();



(lib.glass1 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(43);
}).prototype = p = new cjs.Sprite();



(lib.gravity_explosion_1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(44);
}).prototype = p = new cjs.Sprite();



(lib.gravity_explosion_2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(45);
}).prototype = p = new cjs.Sprite();



(lib.hair1 = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.hair2 = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.hair3 = function() {
	this.spriteSheet = ss["storage_atlas_6"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.hair4 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.hair5 = function() {
	this.spriteSheet = ss["storage_atlas_10"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.hair6 = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.hair7 = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.hair8 = function() {
	this.spriteSheet = ss["storage_atlas_7"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.hairstyle_1_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.hairstyle_2_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.hairstyle_3_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.hairstyle_4_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.hairstyle_5_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.hairstyle_6_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.hairstyle_7_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.hairstyle_8_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.hanger2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(46);
}).prototype = p = new cjs.Sprite();



(lib.hanger_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(47);
}).prototype = p = new cjs.Sprite();



(lib.hat1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(48);
}).prototype = p = new cjs.Sprite();



(lib.hat2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(49);
}).prototype = p = new cjs.Sprite();



(lib.hat3_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(50);
}).prototype = p = new cjs.Sprite();



(lib.hat_back1 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(51);
}).prototype = p = new cjs.Sprite();



(lib.head1 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(52);
}).prototype = p = new cjs.Sprite();



(lib.hfmakeup0_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.hint_1_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.hint_2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(53);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_arrow_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(54);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_de_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(55);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_en_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(56);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_es_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(57);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_fr_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(58);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_pt_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(59);
}).prototype = p = new cjs.Sprite();



(lib.hint_filter_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(60);
}).prototype = p = new cjs.Sprite();



(lib.indicator_1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.indicator_2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(61);
}).prototype = p = new cjs.Sprite();



(lib.indicator_part_4_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(62);
}).prototype = p = new cjs.Sprite();



(lib.instruction_1_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.jewels_1 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.jewels_2 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.jewels_3 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.jewels_4 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.jewels_5 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(63);
}).prototype = p = new cjs.Sprite();



(lib.jewels_6 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.lips00_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(64);
}).prototype = p = new cjs.Sprite();



(lib.lips1 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(65);
}).prototype = p = new cjs.Sprite();



(lib.lips2 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(66);
}).prototype = p = new cjs.Sprite();



(lib.lips3 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(67);
}).prototype = p = new cjs.Sprite();



(lib.lips4 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(68);
}).prototype = p = new cjs.Sprite();



(lib.lips5 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(69);
}).prototype = p = new cjs.Sprite();



(lib.lips6 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(70);
}).prototype = p = new cjs.Sprite();



(lib.lipstick_new10_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(71);
}).prototype = p = new cjs.Sprite();



(lib.lipstick_new12_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(72);
}).prototype = p = new cjs.Sprite();



(lib.lipstick_new16_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(73);
}).prototype = p = new cjs.Sprite();



(lib.lipstick_new26_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(74);
}).prototype = p = new cjs.Sprite();



(lib.lipstick_new28_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(75);
}).prototype = p = new cjs.Sprite();



(lib.lipstick_new7_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(76);
}).prototype = p = new cjs.Sprite();



(lib.location_0_1_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.location_0_2_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.location_0_3_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.location_0_4_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.location_1_1_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.location_1_2_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.location_1_3_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.location_1_4_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.logo_1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(77);
}).prototype = p = new cjs.Sprite();



(lib.logotype_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.lower_shadow_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.lpst1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(78);
}).prototype = p = new cjs.Sprite();



(lib.lpst2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(79);
}).prototype = p = new cjs.Sprite();



(lib.mask1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(80);
}).prototype = p = new cjs.Sprite();



(lib.mirror_1_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.mirror_2_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.more_games_10_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.more_games_11_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(81);
}).prototype = p = new cjs.Sprite();



(lib.more_games_12_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(82);
}).prototype = p = new cjs.Sprite();



(lib.more_games_13_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(83);
}).prototype = p = new cjs.Sprite();



(lib.more_games_14_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(84);
}).prototype = p = new cjs.Sprite();



(lib.more_games_15_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(85);
}).prototype = p = new cjs.Sprite();



(lib.more_games_16_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(86);
}).prototype = p = new cjs.Sprite();



(lib.more_games_17_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(87);
}).prototype = p = new cjs.Sprite();



(lib.more_games_18_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(88);
}).prototype = p = new cjs.Sprite();



(lib.more_games_19_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(89);
}).prototype = p = new cjs.Sprite();



(lib.more_games_1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(90);
}).prototype = p = new cjs.Sprite();



(lib.more_games_2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(91);
}).prototype = p = new cjs.Sprite();



(lib.more_games_3_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.more_games_4_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(92);
}).prototype = p = new cjs.Sprite();



(lib.more_games_5_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(93);
}).prototype = p = new cjs.Sprite();



(lib.more_games_6_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.more_games_7_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.more_games_8_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.more_games_9_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.nav_2_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.nav_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.next_1_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_0_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(94);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(95);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(96);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_3_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(97);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_4_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(98);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_5_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(99);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_6_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(100);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_7_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(101);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_8_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(102);
}).prototype = p = new cjs.Sprite();



(lib.output_numbers_9_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(103);
}).prototype = p = new cjs.Sprite();



(lib.pen_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(104);
}).prototype = p = new cjs.Sprite();



(lib.pet1_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.pet2_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.pet3_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.photo_1_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.photoflash_1_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.photoflash_2_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.photoflash_3_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.pincet2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(105);
}).prototype = p = new cjs.Sprite();



(lib.pincet_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(106);
}).prototype = p = new cjs.Sprite();



(lib.play_1_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.pointer_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(107);
}).prototype = p = new cjs.Sprite();



(lib.radio_button_0_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.radio_button_1_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.redirect_0_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.redirect_1_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.redirect_2_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.redness_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.remove_1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(108);
}).prototype = p = new cjs.Sprite();



(lib.rewards_1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(109);
}).prototype = p = new cjs.Sprite();



(lib.rewards_2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(110);
}).prototype = p = new cjs.Sprite();



(lib.rouge_1 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.rouge_2 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.rouge_3 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.rouge_4 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.rouge_5 = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.rouge_6 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(111);
}).prototype = p = new cjs.Sprite();



(lib.rouge_new10_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(112);
}).prototype = p = new cjs.Sprite();



(lib.rouge_new16_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(113);
}).prototype = p = new cjs.Sprite();



(lib.rouge_new1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(114);
}).prototype = p = new cjs.Sprite();



(lib.rouge_new3_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(115);
}).prototype = p = new cjs.Sprite();



(lib.rouge_new4_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(116);
}).prototype = p = new cjs.Sprite();



(lib.rouge_new6_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(117);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_0_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_10_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_11_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_12_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_13_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(0);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_14_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(1);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_15_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_16_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_17_img = function() {
	this.spriteSheet = ss["storage_atlas_15"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_18_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(3);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_19_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_1_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_20_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_21_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_22_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_23_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_24_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(10);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_25_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(11);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_26_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(12);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_27_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(13);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_28_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(14);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_29_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(15);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_2_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_30_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_31_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_32_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_33_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_3_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_4_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_5_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_6_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_7_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_8_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.round_arrow_9_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_0_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(16);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_10_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(17);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_11_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(18);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_12_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_13_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(20);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_14_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(21);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_15_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(22);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_16_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(23);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_17_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(24);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_18_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_19_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(25);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_1_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(26);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_20_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(27);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_21_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(28);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_22_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_2_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_3_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_4_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(32);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_5_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(33);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_6_img = function() {
	this.spriteSheet = ss["storage_atlas_16"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_7_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(34);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_8_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(35);
}).prototype = p = new cjs.Sprite();



(lib.semicircular_arrow_9_img = function() {
	this.spriteSheet = ss["storage_atlas_17"];
	this.gotoAndStop(36);
}).prototype = p = new cjs.Sprite();



(lib.shad00_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(118);
}).prototype = p = new cjs.Sprite();



(lib.shadow = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(119);
}).prototype = p = new cjs.Sprite();



(lib.shadow_new20_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(120);
}).prototype = p = new cjs.Sprite();



(lib.shadow_new27_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(121);
}).prototype = p = new cjs.Sprite();



(lib.shadow_new31_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(122);
}).prototype = p = new cjs.Sprite();



(lib.shadow_new4_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(123);
}).prototype = p = new cjs.Sprite();



(lib.shadow_new5_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(124);
}).prototype = p = new cjs.Sprite();



(lib.shadow_new6_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(125);
}).prototype = p = new cjs.Sprite();



(lib.shadows_1 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(29);
}).prototype = p = new cjs.Sprite();



(lib.shadows_2 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(30);
}).prototype = p = new cjs.Sprite();



(lib.shadows_3 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(31);
}).prototype = p = new cjs.Sprite();



(lib.shadows_4 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(32);
}).prototype = p = new cjs.Sprite();



(lib.shadows_5 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(33);
}).prototype = p = new cjs.Sprite();



(lib.shadows_6 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(34);
}).prototype = p = new cjs.Sprite();



(lib.shelf1 = function() {
	this.spriteSheet = ss["storage_atlas_8"];
	this.gotoAndStop(2);
}).prototype = p = new cjs.Sprite();



(lib.shelf_2_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(35);
}).prototype = p = new cjs.Sprite();



(lib.shoes1 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(126);
}).prototype = p = new cjs.Sprite();



(lib.shoes2 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(127);
}).prototype = p = new cjs.Sprite();



(lib.shoes3 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(128);
}).prototype = p = new cjs.Sprite();



(lib.shoes4 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(129);
}).prototype = p = new cjs.Sprite();



(lib.shoes5 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(130);
}).prototype = p = new cjs.Sprite();



(lib.shoes6 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(131);
}).prototype = p = new cjs.Sprite();



(lib.sound_1_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(132);
}).prototype = p = new cjs.Sprite();



(lib.sound_2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(133);
}).prototype = p = new cjs.Sprite();



(lib.spraywater = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.stand_img = function() {
	this.spriteSheet = ss["storage_atlas_14"];
	this.gotoAndStop(19);
}).prototype = p = new cjs.Sprite();



(lib.stick3_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(134);
}).prototype = p = new cjs.Sprite();



(lib.stick_2_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(135);
}).prototype = p = new cjs.Sprite();



(lib.stick_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(136);
}).prototype = p = new cjs.Sprite();



(lib.text_rewards_ar_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(36);
}).prototype = p = new cjs.Sprite();



(lib.text_rewards_bg_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(37);
}).prototype = p = new cjs.Sprite();



(lib.text_rewards_de_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(38);
}).prototype = p = new cjs.Sprite();



(lib.text_rewards_en_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(39);
}).prototype = p = new cjs.Sprite();



(lib.text_rewards_es_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(40);
}).prototype = p = new cjs.Sprite();



(lib.text_rewards_fr_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(41);
}).prototype = p = new cjs.Sprite();



(lib.text_rewards_hi_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(42);
}).prototype = p = new cjs.Sprite();



(lib.text_rewards_id_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(43);
}).prototype = p = new cjs.Sprite();



(lib.text_rewards_it_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(44);
}).prototype = p = new cjs.Sprite();



(lib.text_rewards_ja_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(45);
}).prototype = p = new cjs.Sprite();



(lib.text_rewards_pt_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(46);
}).prototype = p = new cjs.Sprite();



(lib.text_rewards_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(47);
}).prototype = p = new cjs.Sprite();



(lib.text_rewards_tr_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(48);
}).prototype = p = new cjs.Sprite();



(lib.thermal_waterani_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(49);
}).prototype = p = new cjs.Sprite();



(lib.title_de_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.title_en_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.title_es_img = function() {
	this.spriteSheet = ss["storage_atlas_12"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_0_en_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(137);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_0_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(138);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_1_en_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(139);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_1_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(140);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_2_en_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(141);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_2_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(142);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_3_en_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(143);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_3_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(144);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_en_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(145);
}).prototype = p = new cjs.Sprite();



(lib.title_filter_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(146);
}).prototype = p = new cjs.Sprite();



(lib.title_fr_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.title_ja_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(6);
}).prototype = p = new cjs.Sprite();



(lib.title_pt_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(7);
}).prototype = p = new cjs.Sprite();



(lib.title_redirect_img = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(50);
}).prototype = p = new cjs.Sprite();



(lib.title_ru_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(8);
}).prototype = p = new cjs.Sprite();



(lib.title_tr_img = function() {
	this.spriteSheet = ss["storage_atlas_13"];
	this.gotoAndStop(9);
}).prototype = p = new cjs.Sprite();



(lib.top1 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(147);
}).prototype = p = new cjs.Sprite();



(lib.top2 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(51);
}).prototype = p = new cjs.Sprite();



(lib.top3 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(148);
}).prototype = p = new cjs.Sprite();



(lib.top4 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(149);
}).prototype = p = new cjs.Sprite();



(lib.top5 = function() {
	this.spriteSheet = ss["storage_atlas_18"];
	this.gotoAndStop(52);
}).prototype = p = new cjs.Sprite();



(lib.top6 = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(150);
}).prototype = p = new cjs.Sprite();



(lib.towel_img = function() {
	this.spriteSheet = ss["storage_atlas_11"];
	this.gotoAndStop(5);
}).prototype = p = new cjs.Sprite();



(lib.track_move_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(151);
}).prototype = p = new cjs.Sprite();



(lib.undereye_img = function() {
	this.spriteSheet = ss["storage_atlas_19"];
	this.gotoAndStop(152);
}).prototype = p = new cjs.Sprite();



(lib.wardrobe_2_img = function() {
	this.spriteSheet = ss["storage_atlas_9"];
	this.gotoAndStop(4);
}).prototype = p = new cjs.Sprite();



(lib.text_rewards_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{en:0,ru:1,de:2,fr:3,it:4,es:5,pt:6,tr:7,ja:8,hi:9,ar:10,id:11});

	// graph
	this.instance = new lib.text_rewards_en_img();
	this.instance.setTransform(-90,-65);

	this.instance_1 = new lib.text_rewards_ru_img();
	this.instance_1.setTransform(-90,-65);

	this.instance_2 = new lib.text_rewards_de_img();
	this.instance_2.setTransform(-90,-65);

	this.instance_3 = new lib.text_rewards_fr_img();
	this.instance_3.setTransform(-90,-65);

	this.instance_4 = new lib.text_rewards_it_img();
	this.instance_4.setTransform(-90,-65);

	this.instance_5 = new lib.text_rewards_es_img();
	this.instance_5.setTransform(-90,-65);

	this.instance_6 = new lib.text_rewards_pt_img();
	this.instance_6.setTransform(-90,-65);

	this.instance_7 = new lib.text_rewards_tr_img();
	this.instance_7.setTransform(-90,-65);

	this.instance_8 = new lib.text_rewards_ja_img();
	this.instance_8.setTransform(-90,-65);

	this.instance_9 = new lib.text_rewards_hi_img();
	this.instance_9.setTransform(-90,-65);

	this.instance_10 = new lib.text_rewards_ar_img();
	this.instance_10.setTransform(-90,-65);

	this.instance_11 = new lib.text_rewards_id_img();
	this.instance_11.setTransform(-90,-65);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_10}]},1).to({state:[{t:this.instance_11}]},1).wait(1));

	// bg
	this.instance_12 = new lib.text_rewards_bg_img();
	this.instance_12.setTransform(-90,-65);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(12));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-65,180,130);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.rewards_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.rewards_2_img();
	this.instance.setTransform(-50,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-40,100,80);
p.frameBounds = [rect];


(lib.rewards_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.rewards_1_img();
	this.instance.setTransform(-50,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-40,100,80);
p.frameBounds = [rect];


(lib.title_redirect_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_redirect_img();
	this.instance.setTransform(-140,-55);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-55,280,110);
p.frameBounds = [rect];


(lib.redirect_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.redirect_2_img();
	this.instance.setTransform(-190,-190);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-190,380,380);
p.frameBounds = [rect];


(lib.redirect_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.redirect_1_img();
	this.instance.setTransform(-190,-190);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-190,380,380);
p.frameBounds = [rect];


(lib.redirect_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.redirect_0_img();
	this.instance.setTransform(-200,-200);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-200,400,400);
p.frameBounds = [rect];


(lib.redirect_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("EhdvAu3MAAAhdtMC7fAAAMAAABdtg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.preloader_18_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F77EBB").s().p("AiVAAICVhiICWBiIiWBjg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// graph
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#F82991").s().p("AkqAAIEqjGIErDGIkrDHg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-20,60,40);
p.frameBounds = [rect];


(lib.preloader_15_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(255,255,255,0)","#FFFFFF"],[0,1],5.8,10.1,-7.6,-13.1).s().p("AhHCHQhAgCgYgqQgXgoAdg2QAeg5BEgmQBAgmA/ACQBAACAYApQAXApgeA2QgdA4hCAnQg+Akg9AAIgGAAg");
	this.shape.setTransform(-54,-91.1,1.97,1.97);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["rgba(255,255,255,0)","#FFFFFF"],[0,1],-2.2,5.9,3,-7.9).s().p("AgUA7QglgHgUgVQgUgVAKgXQAJgZAggMQAhgOAjAHQAlAFAUAVQATAWgJAWQgKAZggAMQgXAKgYAAQgKAAgKgBg");
	this.shape_1.setTransform(0.2,-117.4,1.97,1.97);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

	// graph
	this.shape_2 = new cjs.Shape();
	this.shape_2.graphics.lf(["#FFFFFF","rgba(255,255,255,0)"],[0,0.976],-0.8,-102.7,-0.7,33.2).s().p("AmUFDQioiGABi9QgBi9CoiGQCoiGDsAAQDtAACoCGQCnCGAAC9QAAC9inCGQioCGjtABQjsgBioiGg");
	this.shape_2.setTransform(0.5,-47.8,1.97,1.97);

	this.timeline.addTween(cjs.Tween.get(this.shape_2).wait(1));

	// graph
	this.shape_3 = new cjs.Shape();
	this.shape_3.graphics.lf(["rgba(152,172,255,0)","#BFC2FF"],[0,1],0.5,4.5,0.5,38.5).s().p("Am5B1QivitgIjzQALC0CsB/QC3CKECAAQEDAAC4iKQCph/ANiyQgJDyitCsQi4C3kDAAQkCAAi3i3g");
	this.shape_3.setTransform(0,64.1,1.97,1.97);

	this.timeline.addTween(cjs.Tween.get(this.shape_3).wait(1));

	// graph
	this.shape_4 = new cjs.Shape();
	this.shape_4.graphics.rf(["rgba(255,145,175,0)","#E023A0","rgba(205,24,144,0)"],[0,0.667,1],17,-23,0,17,-23,112.1).s().p("An1H2QjQjQAAkmQAAklDQjQQDQjQElAAQEmAADQDQQDQDQAAElQAAEmjQDQQjQDQkmAAQklAAjQjQg");
	this.shape_4.setTransform(0,0,1.97,1.97);

	this.timeline.addTween(cjs.Tween.get(this.shape_4).wait(1));

	// graph
	this.shape_5 = new cjs.Shape();
	this.shape_5.graphics.lf(["#F252BC","#F87BCE"],[0,1],0,63,0,-69).s().p("An1H2QjQjQAAkmQAAklDQjQQDQjQElAAQEmAADQDQQDQDQAAElQAAEmjQDQQjQDQkmAAQklAAjQjQg");
	this.shape_5.setTransform(0,0,1.97,1.97);

	this.timeline.addTween(cjs.Tween.get(this.shape_5).wait(1));

	// graph
	this.shape_6 = new cjs.Shape();
	this.shape_6.graphics.f("rgba(0,0,0,0.2)").s().p("AvcPeQmbmaAApEQAApDGbmZQGZmbJDAAQJEAAGaGbQGZGZAAJDQAAJEmZGaQmaGZpEAAQpDAAmZmZg");
	this.shape_6.setTransform(4.7,4.7);

	this.timeline.addTween(cjs.Tween.get(this.shape_6).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,284.7,284.7);
p.frameBounds = [rect];


(lib.preloader_13_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#FFFFFF","#FFCCFF"],[0,1],0,-59.9,0,60).s().p("AmoJIQgZgRgPgbQgOgeAAggIAAu7QAAggAOgeQAPgbAZgRQAZgQAdAAQAdAAAaAQILkHfQAZARAPAcQAOAcAAAfQAAAggOAcQgPAcgZARIrkHfQgaAQgdAAQgdAAgZgQg");
	this.shape.setTransform(2,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-60,96,120);
p.frameBounds = [rect];


(lib.preloader_11_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("A07FeQigAAAAihIAAl5QAAihCgAAMAp3AAAQCgAAAAChIAAF5QAAChigAAg");
	this.shape.setTransform(150,35);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,300,70);
p.frameBounds = [rect];


(lib.preloader_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.098)").s().p("A0TgGIAAhkMAonAAAIAABkQqGBxqKAAQqIAAqPhxg");
	this.shape.setTransform(130,10.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,260,21.5);
p.frameBounds = [rect];


(lib.preloader_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#F77EBB","#F82991"],[0,1],0,17,0,-17).s().p("Ax8CqQhHAAgygyQgygyABhGQgBhFAygyQAygyBHABMAj5AAAQBHgBAyAyQAxAyAABFQAABGgxAyQgyAyhHAAg");
	this.shape.setTransform(130,15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// graph
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.lf(["#F77EBB","#F82991"],[0,1],0,-25,0,25).s().p("AyvD5QhTABg6g7Qg6g7AAhTIAAhiQAAhTA6g6QA6g6BTAAMAlfAAAQBTAAA6A6QA6A6ABBTIAABiQgBBTg6A7Qg6A7hTgBg");
	this.shape_1.setTransform(130,15);

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-10,-10,280,50);
p.frameBounds = [rect];


(lib.preloader_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["#66CCFF","#6699FF","#66CCFF"],[0,0.494,1],20,15,20,-15).s().p("A0TCVIAAkqMAonAAAIAAEqg");
	this.shape.setTransform(130,15);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,260,30);
p.frameBounds = [rect];


(lib.preloader_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("A3bXcMAAAgu3MAu3AAAMAAAAu3g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-150,300,300);
p.frameBounds = [rect];


(lib.preloader_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F82991").s().p("AgKDkQgUgHgWgOQhZgygrgmQgygsgdgwQgkg5ABg4QAAhRA/glQApgZAxAAQA5AAAnAZQAcAQAVAgQAVggAdgQQAmgZA6AAQAyAAAoAZQBAAlAABRQAAA4gkA5QgdAwgyAsQgrAmhZAyQgWAOgTAHQgHACgFAAQgFAAgFgCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-23,60,46.1);
p.frameBounds = [rect];


(lib.preloader_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#F77EBB").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.orientation_lock_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("AhFAtIEQAAQAAjMiRiRQiPiRjPAAQiqAAiABjIk1k0QEBjiFeAAQGAAAEQERQEQERABF/IEHAAInmNIg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-88.5,180,177.1);
p.frameBounds = [rect];


(lib.orientation_lock_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#333333").s().p("AhTBUQgkgjABgxQgBgxAkgiQAjgjAwAAQAyAAAiAjQAjAiAAAxQAAAxgjAjQgiAjgyAAQgwAAgjgjg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-12,-12,24,24);
p.frameBounds = [rect];


(lib.orientation_lock_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#333333").s().p("AkgA8QgaAAgRgSQgSgRAAgZQAAgYASgRQARgSAaAAIJBAAQAZAAASASQASARAAAYQAAAZgSARQgSASgZAAg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-6,70,12);
p.frameBounds = [rect];


(lib.orientation_lock_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#333333").s().p("AiwCwQhIhJgBhnQAAgWAFgWQAMhLA4g5QA5g4BLgMQAQgEASAAIAKgBIAOABQBeAEBEBEQBKBKAABmQAABnhKBJQhJBKhnAAQhmAAhKhKgAgKikQg+ADgsAtQgxAxAABDQAAATAEASQAJAuAkAiQAxAxBDAAQBEAAAxgxQAxgxAAhEQAAhDgxgxQgigkgugJQgLgDgMAAIgOgBIgKABg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-25,-25,50,50);
p.frameBounds = [rect];


(lib.orientation_lock_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("A1FbVMAAAg2pMAqLAAAMAAAA2pg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-135,-175,270,350);
p.frameBounds = [rect];


(lib.orientation_lock_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFFFFF").s().p("EgRzAnEQiVgBhphpQhqhpAAiVMAAAhC3QAAiVBqhpQBphpCVgBMAjnAAAQCVABBpBpQBqBpAACVMAAABC3QAACVhqBpQhpBpiVABg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-250,300,500);
p.frameBounds = [rect];


(lib.instruction_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.text = new cjs.Text("text", "100px 'Arial'");
	this.text.lineHeight = 114;
	this.text.lineWidth = 317;
	this.text.setTransform(-158.4,-55.8);

	this.timeline.addTween(cjs.Tween.get(this.text).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-160.4,-57.8,321,115.8);
p.frameBounds = [rect];


(lib.instruction_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFCCFF").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.wardrobe_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.wardrobe_2_img();
	this.instance.setTransform(-220,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-220,-300,440,600);
p.frameBounds = [rect];


(lib.undereye = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.undereye_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,98,59);
p.frameBounds = [rect];


(lib.towel = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.towel_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,387,484);
p.frameBounds = [rect];


(lib.title_filter_body_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_en_img();
	this.instance.setTransform(-100,-20);

	this.instance_1 = new lib.title_filter_ru_img();
	this.instance_1.setTransform(-100,-20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-20,200,40);
p.frameBounds = [rect, rect];


(lib.title_filter_body_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_3_en_img();
	this.instance.setTransform(1,1,0.95,0.95);

	this.instance_1 = new lib.title_filter_3_ru_img();
	this.instance_1.setTransform(1,1,0.95,0.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1,1,228,38);
p.frameBounds = [rect, rect];


(lib.title_filter_body_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_2_en_img();

	this.instance_1 = new lib.title_filter_2_ru_img();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,240,40);
p.frameBounds = [rect, rect];


(lib.title_filter_body_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_1_en_img();
	this.instance.setTransform(1,1,0.95,0.95);

	this.instance_1 = new lib.title_filter_1_ru_img();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1,1,228,38);
p.frameBounds = [rect, new cjs.Rectangle(0,0,240,40)];


(lib.title_filter_body_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.title_filter_0_en_img();
	this.instance.setTransform(1,1,0.95,0.95);

	this.instance_1 = new lib.title_filter_0_ru_img();
	this.instance_1.setTransform(1,1,0.95,0.95);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1,1,228,38);
p.frameBounds = [rect, rect];


(lib.thermal_waterani = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 3
	this.instance = new lib.thermal_waterani_img();
	this.instance.setTransform(0.1,1.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.1,1.3,82,297);
p.frameBounds = [rect];


(lib.stick3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 3
	this.instance = new lib.stick3_img();
	this.instance.setTransform(-5.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-5.5,0,44,282);
p.frameBounds = [rect];


(lib.stick_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.stick_img();
	this.instance.setTransform(-220,-15);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-220,-15,440,30);
p.frameBounds = [rect];


(lib.stick = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.stick_2_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,34,281);
p.frameBounds = [rect];


(lib.stand_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.stand_img();
	this.instance.setTransform(-142,-101);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-142,-101,284,202);
p.frameBounds = [rect];


(lib.spray = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.spraywater();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,320,318);
p.frameBounds = [rect];


(lib.shoes_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.shoes1();

	this.instance_1 = new lib.shoes2();
	this.instance_1.setTransform(2.8,2.4);

	this.instance_2 = new lib.shoes3();
	this.instance_2.setTransform(3.4,-1.2);

	this.instance_3 = new lib.shoes4();
	this.instance_3.setTransform(2.9,0);

	this.instance_4 = new lib.shoes5();
	this.instance_4.setTransform(2,0.2);

	this.instance_5 = new lib.shoes6();
	this.instance_5.setTransform(-1.6,-104.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,65,66);
p.frameBounds = [rect, new cjs.Rectangle(2.8,2.4,65,65), new cjs.Rectangle(3.4,-1.2,64,70), new cjs.Rectangle(2.9,0,61,68), new cjs.Rectangle(2,0.2,65,67), new cjs.Rectangle(-1.6,-104.8,68,170), null];


(lib.shoes_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shoes5();
	this.instance.setTransform(32,-34,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AnBHCIAAuCIODAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-45,90,90);
p.frameBounds = [rect];


(lib.shoes_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shoes4();
	this.instance.setTransform(30,-34,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AnBHCIAAuCIODAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-45,90,90);
p.frameBounds = [rect];


(lib.shoes_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shoes3();
	this.instance.setTransform(32,-35,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AnBHCIAAuCIODAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-45,90,90);
p.frameBounds = [rect];


(lib.shoes_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shoes2();
	this.instance.setTransform(32,-33,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AnBHCIAAuCIODAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-45,90,90);
p.frameBounds = [rect];


(lib.shoes_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shoes1();
	this.instance.setTransform(32,-33,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AnBHCIAAuCIODAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-45,90,90);
p.frameBounds = [rect];


(lib.shelf_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.shelf_2_img();
	this.instance.setTransform(-220,-30);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-220,-30,440,60);
p.frameBounds = [rect];


(lib.shelf = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.shelf1();
	this.instance.setTransform(0.7,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.7,0,948,368);
p.frameBounds = [rect];


(lib.shadows_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.shadows_1();

	this.instance_1 = new lib.shadows_2();

	this.instance_2 = new lib.shadows_3();

	this.instance_3 = new lib.shadows_4();

	this.instance_4 = new lib.shadows_5();

	this.instance_5 = new lib.shadows_6();
	this.instance_5.setTransform(-6.5,-8.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,278,74);
p.frameBounds = [rect, rect, rect, rect, rect, new cjs.Rectangle(-6.5,-8.4,292,82)];


(lib.shadows_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadow_new31_img();
	this.instance.setTransform(-56,-35);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Aq7IlIAAxJIV3AAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-55,140,110);
p.frameBounds = [rect];


(lib.shadows_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadow_new6_img();
	this.instance.setTransform(-56,-35);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Aq7IlIAAxJIV3AAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-55,140,110);
p.frameBounds = [rect];


(lib.shadows_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadow_new20_img();
	this.instance.setTransform(-56,-35);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Aq7IlIAAxJIV3AAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-55,140,110);
p.frameBounds = [rect];


(lib.shadows_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadow_new27_img();
	this.instance.setTransform(-56,-35);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Aq7IlIAAxJIV3AAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-55,140,110);
p.frameBounds = [rect];


(lib.shadows_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadow_new5_img();
	this.instance.setTransform(-56,-35);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Aq7IlIAAxJIV3AAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-55,140,110);
p.frameBounds = [rect];


(lib.shadows_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.shadow_new4_img();
	this.instance.setTransform(-56,-35);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Aq7IlIAAxJIV3AAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-55,140,110);
p.frameBounds = [rect];


(lib.shad00 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.shad00_img();
	this.instance.setTransform(-15.2,-14.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-15.2,-14.1,278,74);
p.frameBounds = [rect];


(lib.set_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AlgFhQiTiTAAjOQAAjNCTiTQCTiTDNAAQDOAACTCTQCTCTAADNQAADOiTCTQiTCTjOAAQjNAAiTiTg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.semicircular_arrow_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.semicircular_arrow_1_img();
	this.instance.setTransform(-120,-90);

	this.instance_1 = new lib.semicircular_arrow_2_img();
	this.instance_1.setTransform(-120,-90);

	this.instance_2 = new lib.semicircular_arrow_3_img();
	this.instance_2.setTransform(-120,-90);

	this.instance_3 = new lib.semicircular_arrow_4_img();
	this.instance_3.setTransform(-120,-90);

	this.instance_4 = new lib.semicircular_arrow_5_img();
	this.instance_4.setTransform(-120,-90);

	this.instance_5 = new lib.semicircular_arrow_6_img();
	this.instance_5.setTransform(-120,-90);

	this.instance_6 = new lib.semicircular_arrow_7_img();
	this.instance_6.setTransform(-120,-90);

	this.instance_7 = new lib.semicircular_arrow_8_img();
	this.instance_7.setTransform(-120,-90);

	this.instance_8 = new lib.semicircular_arrow_9_img();
	this.instance_8.setTransform(-120,-90);

	this.instance_9 = new lib.semicircular_arrow_10_img();
	this.instance_9.setTransform(-120,-90);

	this.instance_10 = new lib.semicircular_arrow_11_img();
	this.instance_10.setTransform(-120,-90);

	this.instance_11 = new lib.semicircular_arrow_12_img();
	this.instance_11.setTransform(-120,-90);

	this.instance_12 = new lib.semicircular_arrow_13_img();
	this.instance_12.setTransform(-120,-90);

	this.instance_13 = new lib.semicircular_arrow_14_img();
	this.instance_13.setTransform(-120,-90);

	this.instance_14 = new lib.semicircular_arrow_15_img();
	this.instance_14.setTransform(-120,-90);

	this.instance_15 = new lib.semicircular_arrow_16_img();
	this.instance_15.setTransform(-120,-90);

	this.instance_16 = new lib.semicircular_arrow_17_img();
	this.instance_16.setTransform(-120,-90);

	this.instance_17 = new lib.semicircular_arrow_18_img();
	this.instance_17.setTransform(-120,-90);

	this.instance_18 = new lib.semicircular_arrow_19_img();
	this.instance_18.setTransform(-120,-90);

	this.instance_19 = new lib.semicircular_arrow_20_img();
	this.instance_19.setTransform(-120,-90);

	this.instance_20 = new lib.semicircular_arrow_21_img();
	this.instance_20.setTransform(-120,-90);

	this.instance_21 = new lib.semicircular_arrow_22_img();
	this.instance_21.setTransform(-120,-90);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_10}]},1).to({state:[{t:this.instance_11}]},1).to({state:[{t:this.instance_12}]},1).to({state:[{t:this.instance_12}]},1).to({state:[{t:this.instance_12}]},1).to({state:[{t:this.instance_13}]},1).to({state:[{t:this.instance_14}]},1).to({state:[{t:this.instance_15}]},1).to({state:[{t:this.instance_16}]},1).to({state:[{t:this.instance_17}]},1).to({state:[{t:this.instance_18}]},1).to({state:[{t:this.instance_19}]},1).to({state:[{t:this.instance_20}]},1).to({state:[{t:this.instance_21}]},1).to({state:[]},1).wait(3));

	// bg
	this.instance_22 = new lib.semicircular_arrow_0_img();
	this.instance_22.setTransform(-120,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance_22).wait(28));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-120,-90,240,180);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.round_arrow_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.round_arrow_1_img();
	this.instance.setTransform(-115,-105);

	this.instance_1 = new lib.round_arrow_2_img();
	this.instance_1.setTransform(-115,-105);

	this.instance_2 = new lib.round_arrow_3_img();
	this.instance_2.setTransform(-115,-105);

	this.instance_3 = new lib.round_arrow_4_img();
	this.instance_3.setTransform(-115,-105);

	this.instance_4 = new lib.round_arrow_5_img();
	this.instance_4.setTransform(-115,-105);

	this.instance_5 = new lib.round_arrow_6_img();
	this.instance_5.setTransform(-115,-105);

	this.instance_6 = new lib.round_arrow_7_img();
	this.instance_6.setTransform(-115,-105);

	this.instance_7 = new lib.round_arrow_8_img();
	this.instance_7.setTransform(-115,-105);

	this.instance_8 = new lib.round_arrow_9_img();
	this.instance_8.setTransform(-115,-105);

	this.instance_9 = new lib.round_arrow_10_img();
	this.instance_9.setTransform(-115,-105);

	this.instance_10 = new lib.round_arrow_11_img();
	this.instance_10.setTransform(-115,-105);

	this.instance_11 = new lib.round_arrow_12_img();
	this.instance_11.setTransform(-115,-105);

	this.instance_12 = new lib.round_arrow_13_img();
	this.instance_12.setTransform(-115,-105);

	this.instance_13 = new lib.round_arrow_14_img();
	this.instance_13.setTransform(-115,-105);

	this.instance_14 = new lib.round_arrow_15_img();
	this.instance_14.setTransform(-115,-105);

	this.instance_15 = new lib.round_arrow_16_img();
	this.instance_15.setTransform(-115,-105);

	this.instance_16 = new lib.round_arrow_17_img();
	this.instance_16.setTransform(-115,-105);

	this.instance_17 = new lib.round_arrow_18_img();
	this.instance_17.setTransform(-115,-105);

	this.instance_18 = new lib.round_arrow_19_img();
	this.instance_18.setTransform(-115,-105);
	this.instance_18._off = true;

	this.instance_19 = new lib.round_arrow_20_img();
	this.instance_19.setTransform(-115,-105);

	this.instance_20 = new lib.round_arrow_21_img();
	this.instance_20.setTransform(-115,-105);

	this.instance_21 = new lib.round_arrow_22_img();
	this.instance_21.setTransform(-115,-105);

	this.instance_22 = new lib.round_arrow_23_img();
	this.instance_22.setTransform(-115,-105);

	this.instance_23 = new lib.round_arrow_24_img();
	this.instance_23.setTransform(-115,-105);

	this.instance_24 = new lib.round_arrow_25_img();
	this.instance_24.setTransform(-115,-105);

	this.instance_25 = new lib.round_arrow_26_img();
	this.instance_25.setTransform(-115,-105);

	this.instance_26 = new lib.round_arrow_27_img();
	this.instance_26.setTransform(-115,-105);

	this.instance_27 = new lib.round_arrow_28_img();
	this.instance_27.setTransform(-115,-105);

	this.instance_28 = new lib.round_arrow_29_img();
	this.instance_28.setTransform(-115,-105);

	this.instance_29 = new lib.round_arrow_30_img();
	this.instance_29.setTransform(-115,-105);

	this.instance_30 = new lib.round_arrow_31_img();
	this.instance_30.setTransform(-115,-105);

	this.instance_31 = new lib.round_arrow_32_img();
	this.instance_31.setTransform(-115,-105);

	this.instance_32 = new lib.round_arrow_33_img();
	this.instance_32.setTransform(-115,-105);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_10}]},1).to({state:[{t:this.instance_11}]},1).to({state:[{t:this.instance_12}]},1).to({state:[{t:this.instance_13}]},1).to({state:[{t:this.instance_14}]},1).to({state:[{t:this.instance_15}]},1).to({state:[{t:this.instance_16}]},1).to({state:[{t:this.instance_17}]},1).to({state:[{t:this.instance_18}]},1).to({state:[{t:this.instance_18}]},1).to({state:[{t:this.instance_18}]},1).to({state:[{t:this.instance_18}]},1).to({state:[{t:this.instance_19}]},1).to({state:[{t:this.instance_20}]},1).to({state:[{t:this.instance_21}]},1).to({state:[{t:this.instance_22}]},1).to({state:[{t:this.instance_23}]},1).to({state:[{t:this.instance_24}]},1).to({state:[{t:this.instance_25}]},1).to({state:[{t:this.instance_26}]},1).to({state:[{t:this.instance_27}]},1).to({state:[{t:this.instance_28}]},1).to({state:[{t:this.instance_29}]},1).to({state:[{t:this.instance_30}]},1).to({state:[{t:this.instance_31}]},1).to({state:[{t:this.instance_32}]},1).to({state:[]},1).wait(3));
	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(19).to({_off:false},0).wait(3).to({_off:true},1).wait(17));

	// bg
	this.instance_33 = new lib.round_arrow_0_img();
	this.instance_33.setTransform(-115,-105);

	this.timeline.addTween(cjs.Tween.get(this.instance_33).wait(40));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-115,-105,230,210);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.rouge = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.rouge_1();

	this.instance_1 = new lib.rouge_2();

	this.instance_2 = new lib.rouge_3();

	this.instance_3 = new lib.rouge_4();

	this.instance_4 = new lib.rouge_5();

	this.instance_5 = new lib.rouge_6();
	this.instance_5.setTransform(16.6,35.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,295,135);
p.frameBounds = [rect, rect, rect, rect, rect, new cjs.Rectangle(16.6,35.1,263,41), null];


(lib.redness = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 3
	this.instance = new lib.redness_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,284,372);
p.frameBounds = [rect];


(lib.pincet2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.pincet2_img();
	this.instance.setTransform(4,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(4,0.1,180,81);
p.frameBounds = [rect];


(lib.pincet = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.pincet_img();
	this.instance.setTransform(3.4,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(3.4,0,181,80);
p.frameBounds = [rect];


(lib.pets = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.pet1_img();

	this.instance_1 = new lib.pet2_img();
	this.instance_1.setTransform(-8.4,104.9);

	this.instance_2 = new lib.pet3_img();
	this.instance_2.setTransform(22.1,-11.2);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,141,250);
p.frameBounds = [rect, new cjs.Rectangle(-8.4,104.9,155,135), new cjs.Rectangle(22.1,-11.2,137,253), null];


(lib.pet_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pet3_img();
	this.instance.setTransform(-68.5,-126.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("ApKVGIizjuMAAfghAIDxkaID+hIIDJCaIMkZ6IAADCIlzJYInKBng");
	this.shape.setTransform(1.3,-0.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75.3,-136.4,153.4,271.1);
p.frameBounds = [rect];


(lib.pet_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pet2_img();
	this.instance.setTransform(-77.5,-67.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AtvgxIBLkZIX1mvICgIIIjBPfIzIAMg");
	this.shape.setTransform(0.3,-1.7);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-87.8,-78,176.2,152.6);
p.frameBounds = [rect];


(lib.pet_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.pet1_img();
	this.instance.setTransform(-70.5,-125);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Ao+RFIjS2hIH9uQIG6haIGCCMMADoAkcIrlDlg");
	this.shape.setTransform(-2,1.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80.5,-133.8,157.1,270.3);
p.frameBounds = [rect];


(lib.pen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 3
	this.instance = new lib.pen_img();
	this.instance.setTransform(0.8,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.8,0,21,291);
p.frameBounds = [rect];


(lib.object_22_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Ap7J8QkIkHAAl1QAAlzEIkIQEHkIF0AAQF1AAEHEIQEHEIABFzQgBF1kHEHQkHEIl1AAQl0AAkHkIg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.object_20_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Ap8J8QkGkHgBl1QABl0EGkIQEIkGF0gBQF1ABEHEGQEHEIABF0QgBF1kHEHQkHEHl1ABQl0gBkIkHg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.object_19_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Ap7J8QkIkIAAl0QAAl0EIkHQEHkIF0AAQF1AAEHEIQEIEHAAF0QAAF0kIEIQkHEIl1AAQl0AAkHkIg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.object_18_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Ap7J8QkIkIAAl0QAAlzEIkIQEIkIFzAAQF1AAEHEIQEIEIAAFzQAAF0kIEIQkHEHl1ABQlzgBkIkHg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.object_15_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AnzRLMAAAgiVIPnAAMAAAAiVg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-110,100,220);
p.frameBounds = [rect];


(lib.object_14_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AnuHvQjMjOgBkhQABkgDMjOQDOjMEggBQEhABDODMQDMDOABEgQgBEhjMDOQjODMkhABQkggBjOjMg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-70,140,140);
p.frameBounds = [rect];


(lib.object_13_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AntHuQjOjNAAkhQAAkgDOjOQDNjMEggBQEhABDODMQDMDOABEgQgBEhjMDNQjODOkhAAQkgAAjNjOg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-70,140,140);
p.frameBounds = [rect];


(lib.object_12_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AnuHvQjMjOgBkhQABkhDMjNQDOjNEgAAQEiAADNDNQDNDNAAEhQAAEhjNDOQjNDMkiABQkggBjOjMg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-70,140,140);
p.frameBounds = [rect];


(lib.object_11_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AnuHuQjNjNAAkhQAAkgDNjOQDOjMEggBQEhABDNDMQDODOAAEgQAAEhjODNQjNDOkhAAQkgAAjOjOg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-70,140,140);
p.frameBounds = [rect];


(lib.object_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AnuHuQjNjNAAkhQAAkgDNjOQDOjMEggBQEhABDNDMQDODOAAEgQAAEhjODNQjNDOkhAAQkgAAjOjOg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-70,-70,140,140);
p.frameBounds = [rect];


(lib.object_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AnzVGMAAAgqLIPnAAMAAAAqLg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-135,100,270);
p.frameBounds = [rect];


(lib.object_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("A+XeYQsmslAAxzQAAxyMmslQMlslRyAAQRyAAMmMlQMlMlABRyQgBRzslMlQsmMlxyAAQxyAAslslg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-275,-275,550,550);
p.frameBounds = [rect];


(lib.object_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AzMdkImywFMASmgrSIPNAAMASKAmTIrZVUg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-166.3,-190.8,332.6,381.6);
p.frameBounds = [rect];


(lib.object_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("ApXVGMAAAgqLISvAAMAAAAqLg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-135,120,270);
p.frameBounds = [rect];


(lib.object_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Ao1I1QjpjrgBlKQABlKDpjrQDrjpFKgBQFLABDqDpQDrDrAAFKQAAFKjrDrQjqDqlLABQlKgBjrjqg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect];


(lib.mirror_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.mirror_2_img();
	this.instance.setTransform(-280,-280);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-280,-280,560,560);
p.frameBounds = [rect];


(lib.mirror_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.mirror_1_img();
	this.instance.setTransform(-280,-280);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-280,-280,560,560);
p.frameBounds = [rect];


(lib.mask1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.mask1_img();
	this.instance.setTransform(49.7,44.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(49.7,44.5,107,106);
p.frameBounds = [rect];


(lib.lpst2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.lpst2_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,36,137);
p.frameBounds = [rect];


(lib.lpst1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.instance = new lib.lpst1_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,36,89);
p.frameBounds = [rect];


(lib.lower_shadow_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.lower_shadow_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,200);
p.frameBounds = [rect];


(lib.lipsall = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.lips1();

	this.instance_1 = new lib.lips2();

	this.instance_2 = new lib.lips3();

	this.instance_3 = new lib.lips4();

	this.instance_4 = new lib.lips5();

	this.instance_5 = new lib.lips6();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,123,68);
p.frameBounds = [rect, rect, rect, rect, rect, rect];


(lib.lips00 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.lips00_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,123,68);
p.frameBounds = [rect];


(lib.lips_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstick_new26_img();
	this.instance.setTransform(-12.5,-55.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AmOK7IAA11IMdAAIAAV1g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-70,80,140);
p.frameBounds = [rect];


(lib.lips_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstick_new7_img();
	this.instance.setTransform(-12.5,-55.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AmOK7IAA11IMdAAIAAV1g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-70,80,140);
p.frameBounds = [rect];


(lib.lips_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstick_new10_img();
	this.instance.setTransform(-12.5,-55.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AmOK7IAA11IMdAAIAAV1g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-70,80,140);
p.frameBounds = [rect];


(lib.lips_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstick_new16_img();
	this.instance.setTransform(-12.5,-55.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AmOK7IAA11IMdAAIAAV1g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-70,80,140);
p.frameBounds = [rect];


(lib.lips_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstick_new12_img();
	this.instance.setTransform(-12.5,-55.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AmOK7IAA11IMdAAIAAV1g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-70,80,140);
p.frameBounds = [rect];


(lib.lips_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.lipstick_new28_img();
	this.instance.setTransform(-12.5,-55.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AmOK7IAA11IMdAAIAAV1g");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-70,80,140);
p.frameBounds = [rect];


(lib.jewels_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.jewels_1();
	this.instance.setTransform(18.3,-13);

	this.instance_1 = new lib.jewels_2();
	this.instance_1.setTransform(23.8,-10.5);

	this.instance_2 = new lib.jewels_3();
	this.instance_2.setTransform(27.5,0.3);

	this.instance_3 = new lib.jewels_4();
	this.instance_3.setTransform(17.7,8.7);

	this.instance_4 = new lib.jewels_5();
	this.instance_4.setTransform(27.5,3.4);

	this.instance_5 = new lib.jewels_6();
	this.instance_5.setTransform(8.2,-3.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(18.3,-13,179,186);
p.frameBounds = [rect, new cjs.Rectangle(23.8,-10.5,164,146), new cjs.Rectangle(27.5,0.3,161,182), new cjs.Rectangle(17.7,8.7,184,189), new cjs.Rectangle(27.5,3.4,154,115), new cjs.Rectangle(8.2,-3.1,195,168), null];


(lib.indicator_part_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.indicator_part_4_img();
	this.instance.setTransform(-20,-20);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.indicator_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.indicator_2_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,220,30);
p.frameBounds = [rect];


(lib.indicator_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.indicator_1_img();
	this.instance.setTransform(-140,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-40,280,80);
p.frameBounds = [rect];


(lib.hint_filter_arrow_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.hint_filter_arrow_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.hint_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.hint_2_img();
	this.instance.setTransform(-33,-51.1,0.825,0.825);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-33,-51.1,66,102.3);
p.frameBounds = [rect];


(lib.hint_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.hint_1_img();
	this.instance.setTransform(-110,-80);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-80,220,160);
p.frameBounds = [rect];


(lib.hfmakeup0 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 3
	this.instance = new lib.hfmakeup0_img();
	this.instance.setTransform(68.8,-44.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(68.8,-44.9,347,413);
p.frameBounds = [rect];


(lib.headdress_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.glass1();
	this.instance.setTransform(-29.8,-7.8,1,1,-14.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AnBHCIAAuCIODAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-45,90,90);
p.frameBounds = [rect];


(lib.headdress_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hat3_img();
	this.instance.setTransform(-32.4,-13.5,1,1,-16);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AnBHCIAAuCIODAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-45,90,90);
p.frameBounds = [rect];


(lib.headdress_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hat2_img();
	this.instance.setTransform(-35.9,-10.8,1,1,-16.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AnBHCIAAuCIODAAIAAOCg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-45,90,90);
p.frameBounds = [rect];


(lib.headdress_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hat_back1();
	this.instance.setTransform(-94.8,-22.7,1,1,-12);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-94.8,-59.3,189.6,118.8);
p.frameBounds = [rect];


(lib.hatb = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.hat_back1();
	this.instance.setTransform(-60.6,-7);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(4));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60.6,-7,176,84);
p.frameBounds = [rect, rect=null, rect, rect, rect];


(lib.hat = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.hat1_img();
	this.instance.setTransform(-59.6,-7);

	this.instance_1 = new lib.hat2_img();

	this.instance_2 = new lib.hat3_img();
	this.instance_2.setTransform(0.6,5.8);

	this.instance_3 = new lib.glass1();
	this.instance_3.setTransform(-1,35);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-59.6,-7,175,76);
p.frameBounds = [rect, new cjs.Rectangle(0,0,63,41), new cjs.Rectangle(0.6,5.8,55,44), new cjs.Rectangle(-1,35,54,30), null];


(lib.hanger2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hanger2_img();
	this.instance.setTransform(-53.5,-28.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.5,-28.5,107,57);
p.frameBounds = [rect];


(lib.hanger = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.hanger_img();
	this.instance.setTransform(-53.5,-28.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.5,-28.5,107,57);
p.frameBounds = [rect];


(lib.hairf = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.fringe1();
	this.instance.setTransform(253.8,28.2);

	this.instance_1 = new lib.fringe2();
	this.instance_1.setTransform(168.1,23.4);

	this.instance_2 = new lib.fringe3();
	this.instance_2.setTransform(324.9,35.3);

	this.instance_3 = new lib.fringe4();
	this.instance_3.setTransform(290.4,28.5);

	this.instance_4 = new lib.fringe5();
	this.instance_4.setTransform(173.4,29.1);

	this.instance_5 = new lib.fringe6();
	this.instance_5.setTransform(219.1,30.1);

	this.instance_6 = new lib.fringe7();
	this.instance_6.setTransform(309.4,27.4);

	this.instance_7 = new lib.fringe8();
	this.instance_7.setTransform(304.9,22.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(253.8,28.2,347,393);
p.frameBounds = [rect, new cjs.Rectangle(168.1,23.4,432,519), new cjs.Rectangle(324.9,35.3,273,220), new cjs.Rectangle(290.4,28.5,281,279), new cjs.Rectangle(173.4,29.1,431,647), new cjs.Rectangle(219.1,30.1,368,677), new cjs.Rectangle(309.4,27.4,261,409), new cjs.Rectangle(304.9,22.8,261,291)];


(lib.hairb = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hb
	this.instance = new lib.hair1();
	this.instance.setTransform(266.6,56.7);

	this.instance_1 = new lib.hair2();
	this.instance_1.setTransform(37.4,76);

	this.instance_2 = new lib.hair3();
	this.instance_2.setTransform(-24.1,79.9);

	this.instance_3 = new lib.hair4();
	this.instance_3.setTransform(331.6,4.8);

	this.instance_4 = new lib.hair5();
	this.instance_4.setTransform(225.9,46.7);

	this.instance_5 = new lib.hair6();
	this.instance_5.setTransform(179.1,77.8);

	this.instance_6 = new lib.hair7();
	this.instance_6.setTransform(141.1,47.1);

	this.instance_7 = new lib.hair8();
	this.instance_7.setTransform(120.6,-46.6);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(266.6,56.7,452,694);
p.frameBounds = [rect, new cjs.Rectangle(37.4,76,651,823), new cjs.Rectangle(-24.1,79.9,568,810), new cjs.Rectangle(331.6,4.8,419,629), new cjs.Rectangle(225.9,46.7,352,682), new cjs.Rectangle(179.1,77.8,409,661), new cjs.Rectangle(141.1,47.1,435,736), new cjs.Rectangle(120.6,-46.6,475,851)];


(lib.forh = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.forh_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,248,119);
p.frameBounds = [rect];


(lib.filters_body_open_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.filters_open_img();
	this.instance.setTransform(-45,-25);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-25,90,50);
p.frameBounds = [rect];


(lib.filters_body_exit_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.filters_exit_img();
	this.instance.setTransform(-45,-25);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-25,90,50);
p.frameBounds = [rect];


(lib.filters_bg_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.filters_bg_img();
	this.instance.setTransform(-190,-130);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-190,-130,380,260);
p.frameBounds = [rect];


(lib.eyes_blinks = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.eyes1();
	this.instance.setTransform(0,-4.4);

	this.instance_1 = new lib.eyes2();
	this.instance_1.setTransform(1.1,-4.4);

	this.instance_2 = new lib.eyes3();
	this.instance_2.setTransform(-1.7,16.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},28).to({state:[{t:this.instance_2}]},2).to({state:[{t:this.instance_1}]},2).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,-4.4,277,75);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect=new cjs.Rectangle(1.1,-4.4,276,75), rect, rect=new cjs.Rectangle(-1.7,16.8,280,53), rect, rect=new cjs.Rectangle(1.1,-4.4,276,75), rect];


(lib.eyebag = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.instance = new lib.eyebag_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,99,48);
p.frameBounds = [rect];


(lib.earring_all = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.earrings1_img();
	this.instance.setTransform(-15.4,0);

	this.instance_1 = new lib.earrings2_img();
	this.instance_1.setTransform(-24.6,-8.3);

	this.instance_2 = new lib.earrings3_img();
	this.instance_2.setTransform(3.9,3.6);

	this.instance_3 = new lib.earrings4_img();
	this.instance_3.setTransform(7.1,8.9);

	this.instance_4 = new lib.earrings5_img();
	this.instance_4.setTransform(7.7,10.2);

	this.instance_5 = new lib.earrings6_img();
	this.instance_5.setTransform(4.4,3.8);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-15.4,0,252,128);
p.frameBounds = [rect, new cjs.Rectangle(-24.6,-8.3,266,76), new cjs.Rectangle(3.9,3.6,214,74), new cjs.Rectangle(7.1,8.9,208,114), new cjs.Rectangle(7.7,10.2,205,75), new cjs.Rectangle(4.4,3.8,209,72), null];


(lib.drops4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.drops4_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,162,83);
p.frameBounds = [rect];


(lib.drops3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.drops3_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,130,78);
p.frameBounds = [rect];


(lib.drops2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.drops2_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,82,108);
p.frameBounds = [rect];


(lib.drops1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.drops1_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,192,94);
p.frameBounds = [rect];


(lib.dot = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2
	this.instance = new lib.dot_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,11,11);
p.frameBounds = [rect];


(lib.creme3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.creme3_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,112,42);
p.frameBounds = [rect];


(lib.creme2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.creme2_img();
	this.instance.setTransform(0,-22.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,-22.5,255,136);
p.frameBounds = [rect];


(lib.cracks = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.cracks_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,81,56);
p.frameBounds = [rect];


(lib.clock = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.clock_img();
	this.instance.setTransform(-0.1,-0.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.1,-0.4,186,195);
p.frameBounds = [rect];


(lib.circles_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,239,45,0.8)").s().p("AuWOXQl8l9AAoaQAAoZF8l8QF9l9IZAAQIaAAF8F9QF9F8AAIZQAAIal9F9Ql8F8oaAAQoZAAl9l8gAtPtPQlfFfAAHwQAAHxFfFfQFfFfHwAAQHxAAFflfQFflfAAnxQAAnwlflfQlflfnxAAQnwAAlfFfg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-130,-130,260,260);
p.frameBounds = [rect];


(lib.checkpoint_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AmOPnIAA/NIMdAAIAAfNg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-100,80,200);
p.frameBounds = [rect];


(lib.check_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.check_1_img();
	this.instance.setTransform(-50,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.browscopy = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#4A3D32").s().p("AmMgaIAHAGIgGAUQgZBKgvBBIgDACIgJABgAmIBEQAohBA5grIAMgHIg0AyQgqAsgeA2QAGgRAJgQgAljBeQAahAAlgiQgcA0gjAvIAAgBgAFoA1IAIACQAwgDAqgYIAWgLQgLAPgQAMQgeAXgZAAQgUAAgSgOgAkLAYQgEAWgSANIgEACgAjRAQQAQgwAggqIgDAPQgPA7gnAyIAJgigAinAKQANhLA+gvQgwBCgdBKIACgSgAExgKIAIgDQAzgMAfAegABOiKIgFALQgsB3h7AGQB1gbA3htgAhfg4QAhgvAzgPIgMAKIgBAAIgDAEIgSANQgsAmgiAwQAKgbASgYgACLgnQAag5AtgqIhPB5IAIgWgAEVgnQA2gpA7AbQhFgGg9AfIARgLgAEHhLQAdgbAageIADAEQgcA+g/AaQgHADgHABQAZgTAWgUgACMh4QAHgLAIgKQgMA0gmAnQgHAHgIAFIAyhSgAAjh3IgCAFQgIAWgUANIgxAlg");
	this.shape.setTransform(223.1,22);

	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("#C4946D").s().p("AnYCJIAOgzQAJglAAgTQAAgHgDgJIgFgSIABgFQATABAAAlQAAAWgKAlQgLAngLAKgAlYBKIAAgEQAAgTAegoQAggnATADQg4AogWA7IgDAAgAjhA1IgBgDQAAgXAKgtQAIgoAGgWIACAAIADAQIADANQAAAYgJAbQgMAlgDAPQAAABAAAAQAAAAgBAAQAAAAgBAAQAAAAgBAAIgEAAgAFaAaIABgDIAAAAIA5gGQAygFATAEQgDACgLABIgnAFIguAFIgMABIgOgBIgBACIgBgFgAAbgFQAUgNASgVIAcghQALgMALgXQAMgZADgEIADABQABAAAAAAQAAABAAAAQAAABAAABQAAAAAAABQAAAfgeAmQgfAngsAVgAEjgMQAAgGAUgHQARgFAMgBQAvABAUAGQAGABAXAMIgdgHQgOgDgkAAQggAAgNADIgRAJIgCABQgBAAAAAAQAAAAAAgBQgBAAAAgBQAAgBAAgBgAg7gLIAAgFQAAgMAXglQASgcAIgIIADgEIABAAIABAEQAAAGgVAkQgUAjgKANIgDAAgACxgNQAnhMAogjQgwBOgcAig");
	this.shape_1.setTransform(221.3,21.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.shape_1},{t:this.shape}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(174,7.8,97.1,28.5);
p.frameBounds = [rect];


(lib.brows = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.brows_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,271,36);
p.frameBounds = [rect];


(lib.body_title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{"en":0,"ru":1,"de":2,"fr":3,"es":4,"pt":5,"tr":6,"ja":7});

	// graph
	this.instance = new lib.title_en_img();
	this.instance.setTransform(-195,-180);

	this.instance_1 = new lib.title_ru_img();
	this.instance_1.setTransform(-195,-180);

	this.instance_2 = new lib.title_de_img();
	this.instance_2.setTransform(-195,-180);

	this.instance_3 = new lib.title_fr_img();
	this.instance_3.setTransform(-195,-180);

	this.instance_4 = new lib.title_es_img();
	this.instance_4.setTransform(-195,-180);

	this.instance_5 = new lib.title_pt_img();
	this.instance_5.setTransform(-195,-180);

	this.instance_6 = new lib.title_tr_img();
	this.instance_6.setTransform(-195,-180);

	this.instance_7 = new lib.title_ja_img();
	this.instance_7.setTransform(-195,-180);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-195,-180,390,360);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect];


(lib.body_pointer_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.pointer_img();
	this.instance.setTransform(-112,-59);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-112,-59,120,120);
p.frameBounds = [rect];


(lib.body_nav_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_img();
	this.instance.setTransform(-90,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-60,180,120);
p.frameBounds = [rect];


(lib.body_nav_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_2_img();
	this.instance.setTransform(-80,-80);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect];


(lib.blush_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.rouge_new10_img();
	this.instance.setTransform(-39,-32);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AokImIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.blush_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.rouge_new6_img();
	this.instance.setTransform(-39,-32);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AokImIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.blush_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.rouge_new4_img();
	this.instance.setTransform(-39,-32);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AokImIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.blush_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.rouge_new16_img();
	this.instance.setTransform(-39,-32);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AokImIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.blush_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.rouge_new3_img();
	this.instance.setTransform(-39,-32);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AokIlIAAxJIRJAAIAARJg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.blush_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.rouge_new1_img();
	this.instance.setTransform(-39,-32);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AokImIAAxKIRJAAIAARKg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect];


(lib.blondie_makeup = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.blondie_makeup_img();
	this.instance.setTransform(263.5,45);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(263.5,45,360,555);
p.frameBounds = [rect];


(lib.blik3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.blik3_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,54,15);
p.frameBounds = [rect];


(lib.blik1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.blik1_img();
	this.instance.setTransform(0,-0.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,-0.8,68,10);
p.frameBounds = [rect];


(lib.bg_title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.bg_title_img();
	this.instance.setTransform(-195,-180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-195,-180,390,360);
p.frameBounds = [rect];


(lib.bar_top = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("EgfxAmDIAAjNIhUAAMASOhI4MAjgAAAMAMdBMFgAjgv2IAOAtQAWAzAfgRIgMg9IAVAbQAbAZARgTQALAGALgLIAEgEIABgIIAAgCIg2iAIAIAHQAHAFALAAQAIAAAEgEQADgDACgHIhChtIiPAZIhsBuIgnB2QANAMASAIQARAHAKAAQAaAAAog6IAKgOIAIgJIAYgNIAAAAgAD6x/IAuBFQArBBArgPIA9ggIgLhqIgWAOIh5iXIhugqIhngOIgBACQgDAFAAAFQAAAbAjAIQARAEAnADIAbAQIg8gDIhmAZIgBAFQAAAOAJAHQAJAIANAAQATAAAhgIIg4AWIAAACIAAACIAEAHQAGAIACABQADACAKACQALADAHAAQAVAAAvgTIBIAMIACAGIg4ABIhMAVIAAACQgDAMAMAJQAMAIAMABQAMAAALgEIAVgHgAjbyDIAqgLIAaAng");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:101.3,y:226.2}).wait(6).to({graphics:null,x:0,y:0}).wait(1));

	// Layer 1
	this.instance = new lib.top1();
	this.instance.setTransform(65.5,0.6);

	this.instance_1 = new lib.top2();
	this.instance_1.setTransform(12.1,-4.6);

	this.instance_2 = new lib.top3();
	this.instance_2.setTransform(49.3,-0.7);

	this.instance_3 = new lib.top4();
	this.instance_3.setTransform(64.3,0.9);

	this.instance_4 = new lib.top5();
	this.instance_4.setTransform(10.9,-2.8);

	this.instance_5 = new lib.top6();
	this.instance_5.setTransform(58,1.6);

	this.instance.mask = this.instance_1.mask = this.instance_2.mask = this.instance_3.mask = this.instance_4.mask = this.instance_5.mask = mask;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(65.5,0.6,76,114);
p.frameBounds = [rect, new cjs.Rectangle(12.1,-4.6,189,129), new cjs.Rectangle(49.3,-0.7,117,130), new cjs.Rectangle(64.3,0.9,79,117), new cjs.Rectangle(10.9,-2.8,191,130), new cjs.Rectangle(58,1.6,85,80), null];


(lib.bar_dr = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("EgiPAmDUgIwgs6AbxgfLMAjgAAAUAXsAixgLPApUgAj3v2IAOAtQAWAzAfgRIgMg9IAVAbQAbAZARgTQALAGALgLIAEgEIABgIIAAgCIg2iAIAIAHQAHAFALAAQAIAAAEgEQAEgDABgHIhChtIiPAZIhsBuIgnB2QANAMASAIQARAHAKAAQAaAAApg6IAJgOIAIgJIAYgNIAAAAgADjx/IAuBFQArBBArgPIA9ggIgLhqIgWAOIh4iXIhvgqIhmgOIgCACQgDAFAAAFQAAAbAjAIQARAEAnADIAbAQIg8gDIhmAZIgBAFQAAAOAJAHQAJAIANAAQAUAAAggIIg4AWIAAACIAAACIAEAHQAGAIACABQADACAKACQALADAHAAQAVAAAvgTIBIAMIACAGIg4ABIhMAVIAAACQgCAMALAJQAMAIAMABQAMAAALgEIAVgHgAjxyDIApgLIAaAng");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:103.6,y:226.2}).wait(6).to({graphics:null,x:0,y:0}).wait(1));

	// Layer 1
	this.instance = new lib.dress1();

	this.instance_1 = new lib.dress2();
	this.instance_1.setTransform(-13.5,0.9);

	this.instance_2 = new lib.dress3();
	this.instance_2.setTransform(24.7,1.2);

	this.instance_3 = new lib.dress4();
	this.instance_3.setTransform(32.9,-0.3);

	this.instance_4 = new lib.dress5();
	this.instance_4.setTransform(10,-7.1);

	this.instance_5 = new lib.dress6();
	this.instance_5.setTransform(-111.7,7.8);

	this.instance.mask = this.instance_1.mask = this.instance_2.mask = this.instance_3.mask = this.instance_4.mask = this.instance_5.mask = mask;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,206,256);
p.frameBounds = [rect, new cjs.Rectangle(-13.5,0.9,219,292), new cjs.Rectangle(24.7,1.2,145,410), new cjs.Rectangle(32.9,-0.3,147,208), new cjs.Rectangle(10,-7.1,184,300), new cjs.Rectangle(-111.7,7.8,441,416), null];


(lib.bar_bot = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("Egd7AmDIAAiSIjSAAMASehJzMAjfAAAMAMeBMFgAjZv2IAPAtQAVAzAggRIgNg9IAVAbQAbAZARgTQALAGALgLIAFgEIAAgIIAAgCIg2iAIAIAHQAIAFAKAAQAJAAAEgEQADgDABgHIhChtIiPAZIhsBuIgnB2QANAMATAIQARAHAJAAQAbAAAog6IAKgOIAIgJIAXgNIAAAAgAEBx/IAvBFQArBBArgPIA9ggIgMhqIgVAOIh5iXIhvgqIhmgOIgBACQgDAFAAAFQAAAbAjAIQAQAEAoADIAbAQIg9gDIhlAZIgBAFQAAAOAJAHQAIAIANAAQAUAAAggIIg4AWIAAACIAAACIAFAHQAGAIACABQACACALACQALADAGAAQAWAAAugTIBIAMIADAGIg5ABIhMAVIAAACQgCAMALAJQAMAIAMABQAMAAALgEIAWgHgAjTyDIApgLIAbAng");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:100.5,y:226.2}).wait(6).to({graphics:null,x:0,y:0}).wait(1));

	// Layer 1
	this.instance = new lib.bottom1();
	this.instance.setTransform(30.8,110.7);

	this.instance_1 = new lib.bottom2();
	this.instance_1.setTransform(10.4,111.4);

	this.instance_2 = new lib.bottom3_img();
	this.instance_2.setTransform(36.8,110.8);

	this.instance_3 = new lib.bottom4();
	this.instance_3.setTransform(64.7,96.7);

	this.instance_4 = new lib.bottom5();
	this.instance_4.setTransform(64.2,102.6);

	this.instance_5 = new lib.bottom6();
	this.instance_5.setTransform(52.5,104.7);

	this.instance.mask = this.instance_1.mask = this.instance_2.mask = this.instance_3.mask = this.instance_4.mask = this.instance_5.mask = mask;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(30.8,110.7,143,100);
p.frameBounds = [rect, new cjs.Rectangle(10.4,111.4,184,137), new cjs.Rectangle(36.8,110.8,140,133), new cjs.Rectangle(64.7,96.7,84,316), new cjs.Rectangle(64.2,102.6,85,240), new cjs.Rectangle(52.5,104.7,120,166), null];


(lib.bag_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bag3();
	this.instance.setTransform(-21.6,-64,1,1,19.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AnAI3Ig5luIGmslIDHACIGGNcIiCFbg");
	this.shape.setTransform(-5.4,-3.2);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-57.4,-64,114.9,128.1);
p.frameBounds = [rect];


(lib.bag_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bag2();
	this.instance.setTransform(-17.6,-62.5,1,1,14.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AmTJcIhIjKIFgwbIEiACIE1OdIhnF0g");
	this.shape.setTransform(-9.9,-3.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-57.5,-68.7,103.7,131.3);
p.frameBounds = [rect];


(lib.bag_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.bag1();
	this.instance.setTransform(-12.5,-71.8,1,1,15.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AmRJhIGk1aIE8AgIBDXTg");
	this.shape.setTransform(-16.1,0.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-56.3,-75.4,103.6,152.6);
p.frameBounds = [rect];


(lib.bag = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("Egf/AmDIAAj1IhBAAMASEhIQMAjgAAAMAMdBMFgAjlv2IAOAtQAWAzAfgSIgMg8IAVAbQAbAaARgVQALAHALgKIAEgFIABgIIAAgCIg2iAIAIAHQAHAFALAAQAIAAAEgEQADgDACgHIhChsIiPAYIhsBvIgnB2QANALASAIQARAIAKAAQAagBApg6IAJgOIAIgIIAYgOIAAgBgAD1x/IAuBFQArBBArgPIA9ggIgLhqIgWAPIh4iYIhvgrIhmgMIgCABQgDAFAAAFQAAAbAjAIQARAEAnAEIAbAPIg8gDIhmAZIgBAFQAAANAJAIQAJAIANAAQATAAAhgIIg4AWIAAAFIAEAGQAGAHACACQADABAKADQALADAHAAQAVAAAvgTIBIANIACAFIg4AAIhMAWIAAACQgDAMAMAIQAMAKAMgBQAMABALgEIAVgHgAjfyDIApgKIAaAmg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:-13.4,y:123.7}).wait(3).to({graphics:null,x:0,y:0}).wait(1));

	// Layer 1
	this.instance = new lib.bag1();

	this.instance_1 = new lib.bag2();
	this.instance_1.setTransform(-3.8,-0.4);

	this.instance_2 = new lib.bag3();
	this.instance_2.setTransform(-14.4,-2.5);

	this.instance.mask = this.instance_1.mask = this.instance_2.mask = mask;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,62,132);
p.frameBounds = [rect, new cjs.Rectangle(-3.8,-0.4,66,112), new cjs.Rectangle(-14.4,-2.5,84,106), null];


(lib.arr2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.arr2_img();
	this.instance.setTransform(-1,-2.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-1,-2.2,8,66);
p.frameBounds = [rect];


(lib.arr1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.arr1_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,13,59);
p.frameBounds = [rect];


(lib.animation_for_pointer_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.animation_for_pointer_1_img();
	this.instance.setTransform(-90,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.curtain_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.curtain_3_img();
	this.instance.setTransform(-300,-300);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-300,-300,600,600);
p.frameBounds = [rect];


(lib.curtain_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FFC4CA").s().p("EhdvAu4MAAAhdvMC7eAAAMAAABdvg");
	this.shape.setTransform(600,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,600);
p.frameBounds = [rect];


(lib.curtain_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.curtain_2_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,600);
p.frameBounds = [rect];


(lib.curtain_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.curtain_1_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,1200,600);
p.frameBounds = [rect];


(lib.copyright_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.copyright_img();
	this.instance.setTransform(-250,-150);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-250,-150,500,300);
p.frameBounds = [rect];


(lib.copyright_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.498)").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.radio_button_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.radio_button_0_img();
	this.instance.setTransform(-20,-20,0.222,0.222);

	this.instance_1 = new lib.radio_button_1_img();
	this.instance_1.setTransform(-20,-20,0.222,0.222);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect, rect];


(lib.photoflash_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("AvnHzIAAvmIfOAAIAAPmg");
	this.shape.setTransform(80,80,0.8,1.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,160,160);
p.frameBounds = [rect];


(lib.photoflash_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(1));

	// animation
	this.instance = new lib.photoflash_1_img();
	this.instance.setTransform(-94,-87,0.72,0.72);

	this.instance_1 = new lib.photoflash_2_img();
	this.instance_1.setTransform(-93,-92,0.72,0.72);

	this.instance_2 = new lib.photoflash_3_img();
	this.instance_2.setTransform(-95,-90,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance_2}]},2).to({state:[{t:this.instance_1}]},2).to({state:[{t:this.instance}]},2).to({state:[]},2).wait(5));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-94,-87,187.9,174.3);
p.frameBounds = [rect, rect, rect=new cjs.Rectangle(-93,-92,194.4,183.6), rect, rect=new cjs.Rectangle(-95,-90,190.8,180), rect, rect=new cjs.Rectangle(-93,-92,194.4,183.6), rect, rect=new cjs.Rectangle(-94,-87,187.9,174.3), rect, rect=null, rect, rect, rect, rect];


(lib.photoflash_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.2)").s().p("EhduAu4MAAAhdvMC7dAAAMAAABdvg");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.output_numbers_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// numbers
	this.instance = new lib.output_numbers_0_img();
	this.instance.setTransform(-20,-20);

	this.instance_1 = new lib.output_numbers_1_img();
	this.instance_1.setTransform(-20,-20);

	this.instance_2 = new lib.output_numbers_2_img();
	this.instance_2.setTransform(-20,-20);

	this.instance_3 = new lib.output_numbers_3_img();
	this.instance_3.setTransform(-20,-20);

	this.instance_4 = new lib.output_numbers_4_img();
	this.instance_4.setTransform(-20,-20);

	this.instance_5 = new lib.output_numbers_5_img();
	this.instance_5.setTransform(-20,-20);

	this.instance_6 = new lib.output_numbers_6_img();
	this.instance_6.setTransform(-20,-20);

	this.instance_7 = new lib.output_numbers_7_img();
	this.instance_7.setTransform(-20,-20);

	this.instance_8 = new lib.output_numbers_8_img();
	this.instance_8.setTransform(-20,-20);

	this.instance_9 = new lib.output_numbers_9_img();
	this.instance_9.setTransform(-20,-20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.ParticleGravityExplosionMC = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.gravity_explosion_1_img();
	this.instance.setTransform(-18,-18,0.75,0.75);

	this.instance_1 = new lib.gravity_explosion_2_img();
	this.instance_1.setTransform(-24,-24);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-18,-18,36,36);
p.frameBounds = [rect, new cjs.Rectangle(-24,-24,48,48)];


(lib.blinking_light_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.498)").s().p("AlbAZQgigvgLgsQgHgaABgoQAAgtARgoQAQgnAegeQAegfAngQQApgRAsAAQA3AAAvAZQAvAZAeArIACAGIADgGQAegrAvgZQAvgZA2AAQAtAAAoARQAoAQAdAfQAfAeAQAnQARAoAAAtQABAogHAaQgLAsgiAvQhXCAkFDGQkEjGhXiAg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-35.1,80,70.3);
p.frameBounds = [rect];


(lib.track_move_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.track_move_img();
	this.instance.setTransform(-50,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.sound_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.sound_2_img();
	this.instance.setTransform(-50,-50);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect];


(lib.sound_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.sound_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.remove_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// bg
	this.instance = new lib.remove_1_img();
	this.instance.setTransform(-40,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect, null];


(lib.play_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_1_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.photo_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.photo_1_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.next_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.next_1_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.more_games_15_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_19_img();
	this.instance.setTransform(-0.4,-0.2,0.26,0.26);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.4,-0.2,8.1,8);
p.frameBounds = [rect];


(lib.more_games_14_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_18_img();
	this.instance.setTransform(0,0.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0.1,16.6,27.4);
p.frameBounds = [rect];


(lib.more_games_13_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_17_img();
	this.instance.setTransform(-0.1,-0.1,0.24,0.24);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.1,-0.1,23.8,24);
p.frameBounds = [rect];


(lib.more_games_12_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.more_games_1_img();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,50,50);
p.frameBounds = [rect];


(lib.more_games_11_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_16_img();
	this.instance.setTransform(2.7,-7.5,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(2.7,-7.5,41.1,43.2);
p.frameBounds = [rect];


(lib.more_games_10_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_6_img();
	this.instance.setTransform(-69.8,-64.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-69.8,-64.1,139.7,128.2);
p.frameBounds = [rect];


(lib.more_games_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.more_games_15_img();
	this.instance.setTransform(0,0,0.822,0.822);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,82.2,60);
p.frameBounds = [rect];


(lib.more_games_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_14_img();
	this.instance.setTransform(0.3,0.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.3,0.1,49.7,67.7);
p.frameBounds = [rect];


(lib.more_games_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_13_img();
	this.instance.setTransform(0.1,-0.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.1,-0.1,7.2,7.9);
p.frameBounds = [rect];


(lib.more_games_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_10_img();
	this.instance.setTransform(0,1.5,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,1.5,133.9,135.4);
p.frameBounds = [rect];


(lib.more_games_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_9_img();
	this.instance.setTransform(0.1,-0.1,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.1,-0.1,133.9,114.5);
p.frameBounds = [rect];


(lib.more_games_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_8_img();
	this.instance.setTransform(-0.1,0,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.1,0,134.7,95.1);
p.frameBounds = [rect];


(lib.more_games_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.more_games_7_img();
	this.instance.setTransform(-0.3,0,0.72,0.72);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-0.3,0,134.7,123.1);
p.frameBounds = [rect];


(lib.logotype_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.logotype_img();
	this.instance.setTransform(-170,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A4CGPQihABAAigIAAnfQAAigChABMAwFAAAQChgBAACgIAAHfQAACgihgBg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-170,-40,340,80);
p.frameBounds = [rect];


(lib.logo_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.logo_1_img();
	this.instance.setTransform(-110,-40);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("At5GPQhWABg+g+Qg9g9AAhYIAAl5QAAhYA9g9QA+g+BWABIbzAAQBWgBA+A+QA9A9AABYIAAF5QAABYg9A9Qg+A+hWgBg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-40,220,80);
p.frameBounds = [rect];


(lib.instruction_1_mc_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.instruction_1_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.full_screen_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.full_screen_2_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.full_screen_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.full_screen_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.free_games_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.free_games_2_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.free_games_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.free_games_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.facebook_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.facebook_img();
	this.instance.setTransform(-60,-60,0.667,0.667);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.Cursor = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{"default":0});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#FF0000").s().p("Aj2D3QhnhnAAiQQAAiPBnhnQBnhnCPAAQCQAABnBnQBnBnAACPQAACQhnBnQhnBniQAAQiPAAhnhng");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-35,70,70);
p.frameBounds = [rect];


(lib.credits_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.credits_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.bg_small_buttons_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.bg_small_buttons_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.bg_large_buttons_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.bg_large_buttons_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.beam_light_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
		this.mouseChildren = false;
		this.mouseEnabled = false;
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// graph
	this.shape = new cjs.Shape();
	this.shape.graphics.lf(["rgba(255,255,255,0)","rgba(255,255,255,0.298)","rgba(255,255,255,0)"],[0.024,0.494,0.984],-75.1,0,74.9,0).s().p("EgLsAnEMAAAhOHIXZAAMAAABOHg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75,-250,150,500);
p.frameBounds = [rect];


(lib.banner_play_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.banner_play_2_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.banner_play_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.banner_play_1_img();
	this.instance.setTransform(-60,-60);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.again_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.again_1_img();
	this.instance.setTransform(-95,-95);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.text_rewards_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		ищем наиболее подходящий язык
		https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		/*
		
		*/
		var label_str = "en";
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		/*
		
		*/
		if ((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be") || (lang_str == "kk") || (lang_str == "uz"))
		{
			label_str = "ru";
		}
		if (lang_str == "de")
		{
			label_str = "de";
		}
		if (lang_str == "fr")
		{
			label_str = "fr";
		}
		if (lang_str == "it")
		{
			label_str = "it";
		}
		if (lang_str == "es")
		{
			label_str = "es";
		}
		if (lang_str == "pt")
		{
			label_str = "pt";
		}
		if (lang_str == "tr")
		{
			label_str = "tr";
		}
		if (lang_str == "ja")
		{
			label_str = "ja";
		}
		if (lang_str == "hi")
		{
			label_str = "hi";
		}
		if (lang_str == "ar")
		{
			label_str = "ar";
		}
		if (lang_str == "id")
		{
			label_str = "id";
		}
		/*
		
		*/
		this.body_mc.gotoAndStop(label_str);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.text_rewards_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-65,180,130);
p.frameBounds = [rect];


(lib.text_rewards_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.text_rewards_2_mc();
	this.instance.alpha = 0.012;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(49).to({_off:false},0).to({y:-20,alpha:0.672},10).to({y:0,alpha:1},5).wait(60).to({alpha:0.012},15).to({_off:true},1).wait(90));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = null;
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-90,-65,180,130), new cjs.Rectangle(-90,-67,180,130), new cjs.Rectangle(-90,-69,180,130), new cjs.Rectangle(-90,-71,180,130), new cjs.Rectangle(-90,-73,180,130), new cjs.Rectangle(-90,-75,180,130), new cjs.Rectangle(-90,-77,180,130), new cjs.Rectangle(-90,-79,180,130), new cjs.Rectangle(-90,-81,180,130), new cjs.Rectangle(-90,-83,180,130), new cjs.Rectangle(-90,-85,180,130), new cjs.Rectangle(-90,-81,180,130), new cjs.Rectangle(-90,-77,180,130), new cjs.Rectangle(-90,-73,180,130), new cjs.Rectangle(-90,-69,180,130), rect=new cjs.Rectangle(-90,-65,180,130), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect=null, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.rewards_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// text
	this.instance = new lib.text_rewards_1_mc();
	this.instance.setTransform(0,-76);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(100));

	// animation
	this.instance_1 = new lib.rewards_2_mc();
	this.instance_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(49).to({alpha:1},10).wait(10).to({alpha:0.012},10).wait(21));

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AinE4QhegDhKgIQgkgEgagZQgcgYgHgkQgLgtgEg8QgCgkAAhHQABhFACglQADg8ALgtQAHgkAcgZQAagYAkgEQBLgIBdgDQA4gBBvAAQBwAAA5ABQBdADBKAIQAkAEAbAYQAbAZAIAkQALAtADA8QACAkAABGQAABHgCAkQgEA8gKAtQgJAkgbAYQgaAZgkAEQhKAIhdADQg5ABhwAAQhvAAg4gBg");

	// animation
	this.instance_2 = new lib.beam_light_0_mc();
	this.instance_2.setTransform(-200.1,0,0.526,0.526,30,0,0,-0.1,0.1);
	this.instance_2._off = true;

	this.instance_2.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(49).to({_off:false},0).to({regX:0,regY:0,scaleX:1,scaleY:1,x:-200},20).to({regX:0.1,regY:-0.1,scaleX:0.53,scaleY:0.53,x:200.1},20).wait(11));

	// bg
	this.instance_3 = new lib.rewards_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-40,100,80);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.redirect_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// title
	this.instance = new lib.title_redirect_mc();
	this.instance.setTransform(0,240);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(220));

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AAdedIgdgkIgcAkI9OAAMAAAg85MA7VAAAMAAAA85g");
	mask.setTransform(0,5);

	// image_1
	this.instance_1 = new lib.redirect_4_mc();

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(39).to({alpha:0.012},15).to({_off:true},1).wait(149).to({_off:false,scaleX:0.5,scaleY:0.5,x:95,y:95},0).to({scaleX:1,scaleY:1,x:0,y:0,alpha:1},15).wait(1));

	// image_2
	this.instance_2 = new lib.redirect_5_mc();
	this.instance_2._off = true;

	this.instance_2.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(39).to({_off:false},0).wait(55).to({alpha:0.012},15).to({_off:true},1).wait(39).to({_off:false,scaleX:0.5,scaleY:0.5,x:-95,y:-95},0).to({scaleX:1,scaleY:1,x:0,y:0,alpha:1},15).wait(56));

	// image_1
	this.instance_3 = new lib.redirect_4_mc();
	this.instance_3._off = true;

	this.instance_3.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(94).to({_off:false},0).wait(70).to({_off:true},1).wait(55));

	// bg
	this.instance_4 = new lib.redirect_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(220));

	// hit
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("EggyAlgMAAAhK/MBBlAAAMAAABK/g");
	this.shape.setTransform(0,30);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(220));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-210,-210,420,505);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_16_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.preloader_13_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({scaleX:1.25,scaleY:1.25,x:-10},5).to({x:10},10).to({scaleX:1,scaleY:1,x:0},5).wait(41));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-60,96,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-50.3,-63,100.8,126), new cjs.Rectangle(-54.5,-66,105.6,132), new cjs.Rectangle(-58.8,-69,110.4,138), new cjs.Rectangle(-63.2,-72,115.2,144), new cjs.Rectangle(-67.5,-75,120,150), new cjs.Rectangle(-65.4,-75,120,150), new cjs.Rectangle(-63.4,-75,120,150), new cjs.Rectangle(-61.4,-75,120,150), new cjs.Rectangle(-59.5,-75,120,150), new cjs.Rectangle(-57.5,-75,120,150), new cjs.Rectangle(-55.5,-75,120,150), new cjs.Rectangle(-53.5,-75,120,150), new cjs.Rectangle(-51.5,-75,120,150), new cjs.Rectangle(-49.5,-75,120,150), new cjs.Rectangle(-47.5,-75,120,150), new cjs.Rectangle(-47.2,-72,115.2,144), new cjs.Rectangle(-47,-69,110.4,138), new cjs.Rectangle(-46.7,-66,105.6,132), new cjs.Rectangle(-46.4,-63,100.8,126), rect=new cjs.Rectangle(-46,-60,96,120), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_14_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.preloader_16_mc();
	this.instance.setTransform(8,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.preloader_15_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,284.7,284.7);
p.frameBounds = [rect];


(lib.preloader_12_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_14_mc();
	this.instance.setTransform(0,0.1,0.462,0.462,0,0,0,0,0.2);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// shadow
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.098)").s().p("AntHuQjOjNAAkhQAAkgDOjOQAygyA5gmQCph1DZAAQDaAACqB1QA4AmAzAyQDMDOABEgQgBEhjMDNQjODOkhAAQkgAAjNjOg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

	// bg
	this.shape_1 = new cjs.Shape();
	this.shape_1.graphics.f("rgba(255,255,255,0.008)").s().p("Ap7J8QkHkIgBl0QABlzEHkIQBChBBHgxQDbiWEXAAQEYAADbCWQBIAxBBBBQEIEIAAFzQAAF0kIEIQkHEHl1ABQlzgBkIkHg");

	this.timeline.addTween(cjs.Tween.get(this.shape_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180,180);
p.frameBounds = [rect];


(lib.preloader_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_99 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(99).call(this.frame_99).wait(1));

	// decor
	this.instance = new lib.preloader_18_mc();
	this.instance.setTransform(130,32,0.4,0.4);

	this.instance_1 = new lib.preloader_18_mc();
	this.instance_1.setTransform(130,-2,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(100));

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AAVCVIgVgYIgUAYIxtAAQg7gBgqgrQgrgqgCg8IAAgFQACg8ArgqQAqgrA7gCIRtAAIAUAaIAVgaIRtAAQA7ACArArQAqAqACA8IAAAFQgCA8gqAqQgrArg7ABg");
	mask.setTransform(130,15);

	// shadow
	this.instance_2 = new lib.preloader_10_mc();

	this.instance_2.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(100));

	// animation
	this.instance_3 = new lib.preloader_7_mc();
	this.instance_3.setTransform(0,0,0.003,1);

	this.instance_3.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({scaleX:1},99).wait(1));

	// bg
	this.instance_4 = new lib.preloader_8_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(100));

	// shadow
	this.instance_5 = new lib.preloader_11_mc();
	this.instance_5.setTransform(-20,-20);
	this.instance_5.alpha = 0.102;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,70);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.preloader_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_2_mc();
	this.instance.setTransform(-525,0);

	this.instance_1 = new lib.preloader_2_mc();
	this.instance_1.setTransform(-455,0);

	this.instance_2 = new lib.preloader_2_mc();
	this.instance_2.setTransform(-385,0);

	this.instance_3 = new lib.preloader_2_mc();
	this.instance_3.setTransform(-315,0);

	this.instance_4 = new lib.preloader_2_mc();
	this.instance_4.setTransform(-245,0);

	this.instance_5 = new lib.preloader_2_mc();
	this.instance_5.setTransform(-105.5,0);

	this.instance_6 = new lib.preloader_2_mc();
	this.instance_6.setTransform(-175,0);

	this.instance_7 = new lib.preloader_2_mc();
	this.instance_7.setTransform(525,0);

	this.instance_8 = new lib.preloader_2_mc();
	this.instance_8.setTransform(455,0);

	this.instance_9 = new lib.preloader_2_mc();
	this.instance_9.setTransform(385,0);

	this.instance_10 = new lib.preloader_2_mc();
	this.instance_10.setTransform(315,0);

	this.instance_11 = new lib.preloader_2_mc();
	this.instance_11.setTransform(245,0);

	this.instance_12 = new lib.preloader_2_mc();
	this.instance_12.setTransform(175,0);

	this.instance_13 = new lib.preloader_2_mc();
	this.instance_13.setTransform(105,0);

	this.instance_14 = new lib.preloader_2_mc();
	this.instance_14.setTransform(35,0);

	this.instance_15 = new lib.preloader_2_mc();
	this.instance_15.setTransform(-35,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-555,-23,1110,46.1);
p.frameBounds = [rect];


(lib.preloader_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_2_mc();
	this.instance.setTransform(-560,0);

	this.instance_1 = new lib.preloader_2_mc();
	this.instance_1.setTransform(-490,0);

	this.instance_2 = new lib.preloader_2_mc();
	this.instance_2.setTransform(-420,0);

	this.instance_3 = new lib.preloader_2_mc();
	this.instance_3.setTransform(-350,0);

	this.instance_4 = new lib.preloader_2_mc();
	this.instance_4.setTransform(-280,0);

	this.instance_5 = new lib.preloader_2_mc();
	this.instance_5.setTransform(-210,0);

	this.instance_6 = new lib.preloader_2_mc();
	this.instance_6.setTransform(-140,0);

	this.instance_7 = new lib.preloader_2_mc();
	this.instance_7.setTransform(-70,0);

	this.instance_8 = new lib.preloader_2_mc();
	this.instance_8.setTransform(560,0);

	this.instance_9 = new lib.preloader_2_mc();
	this.instance_9.setTransform(490,0);

	this.instance_10 = new lib.preloader_2_mc();
	this.instance_10.setTransform(420,0);

	this.instance_11 = new lib.preloader_2_mc();
	this.instance_11.setTransform(350,0);

	this.instance_12 = new lib.preloader_2_mc();
	this.instance_12.setTransform(280,0);

	this.instance_13 = new lib.preloader_2_mc();
	this.instance_13.setTransform(210,0);

	this.instance_14 = new lib.preloader_2_mc();
	this.instance_14.setTransform(140,0);

	this.instance_15 = new lib.preloader_2_mc();
	this.instance_15.setTransform(70,0);

	this.instance_16 = new lib.preloader_2_mc();
	this.instance_16.setTransform(0,0.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-590,-23,1180,46.1);
p.frameBounds = [rect];


(lib.preloader_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.preloader_4_mc();
	this.instance.setTransform(400,50);
	this.instance.alpha = 0.199;

	this.instance_1 = new lib.preloader_4_mc();
	this.instance_1.setTransform(400,550);
	this.instance_1.alpha = 0.199;

	this.instance_2 = new lib.preloader_3_mc();
	this.instance_2.setTransform(400,500);
	this.instance_2.alpha = 0.148;

	this.instance_3 = new lib.preloader_3_mc();
	this.instance_3.setTransform(400,100);
	this.instance_3.alpha = 0.148;

	this.instance_4 = new lib.preloader_4_mc();
	this.instance_4.setTransform(400,450);
	this.instance_4.alpha = 0.102;

	this.instance_5 = new lib.preloader_4_mc();
	this.instance_5.setTransform(400,150);
	this.instance_5.alpha = 0.102;

	this.instance_6 = new lib.preloader_3_mc();
	this.instance_6.setTransform(400,400);
	this.instance_6.alpha = 0.051;

	this.instance_7 = new lib.preloader_3_mc();
	this.instance_7.setTransform(400,200);
	this.instance_7.alpha = 0.051;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// graph
	this.instance_8 = new lib.preloader_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.orientation_lock_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.orientation_lock_8_mc();
	this.instance.setTransform(60,0);

	this.instance_1 = new lib.orientation_lock_6_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-12,107,24);
p.frameBounds = [rect];


(lib.wardrobe_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.stand_mc();
	this.instance.setTransform(325,-92,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.stand_mc();
	this.instance_1.setTransform(290,92,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// graph
	this.instance_2 = new lib.stand_mc();
	this.instance_2.setTransform(-325,-92);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// graph
	this.instance_3 = new lib.stand_mc();
	this.instance_3.setTransform(-290,92);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-467,-193,934,386);
p.frameBounds = [rect];


(lib.wardrobe_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.stand_mc();
	this.instance.setTransform(-325,-92);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.stand_mc();
	this.instance_1.setTransform(-290,92);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-467,-193,319,386);
p.frameBounds = [rect];


(lib.wardrobe_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.stand_mc();
	this.instance.setTransform(325,-165,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.stand_mc();
	this.instance_1.setTransform(325,-10,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// graph
	this.instance_2 = new lib.stand_mc();
	this.instance_2.setTransform(290,145,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// graph
	this.instance_3 = new lib.stand_mc();
	this.instance_3.setTransform(-325,-165);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// graph
	this.instance_4 = new lib.stand_mc();
	this.instance_4.setTransform(-325,-10);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// graph
	this.instance_5 = new lib.stand_mc();
	this.instance_5.setTransform(-290,145);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-467,-266,934,512);
p.frameBounds = [rect];


(lib.title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if ((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop("ru");
		}
		else if (lang_str == "de")
		{
			this.body_mc.gotoAndStop("de");
		}
		else if (lang_str == "fr")
		{
			this.body_mc.gotoAndStop("fr");
		}
		else if (lang_str == "es")
		{
			this.body_mc.gotoAndStop("es");
		}
		else if (lang_str == "pt")
		{
			this.body_mc.gotoAndStop("pt");
		}
		else if (lang_str == "tr")
		{
			this.body_mc.gotoAndStop("tr");
		}
		else if (lang_str == "ja")
		{
			this.body_mc.gotoAndStop("ja");
		}
		else
		{
			this.body_mc.gotoAndStop("en");
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.body_title_mc();
	this.body_mc.setTransform(-0.5,-0.5,1,1,0,0,0,-0.5,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-195,-180,390,360);
p.frameBounds = [rect];


(lib.title_filter_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-99.5,-19.5,200,40);
p.frameBounds = [rect];


(lib.title_filter_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_3_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1.5,1.5,228,38);
p.frameBounds = [rect];


(lib.title_filter_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_2_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0.5,0.5,240,40);
p.frameBounds = [rect];


(lib.title_filter_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_1_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1.5,1.5,228,38);
p.frameBounds = [rect];


(lib.title_filter_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		*/
		this.stop();
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop(1);
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.title_filter_body_0_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);
	this.body_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(1.5,1.5,228,38);
p.frameBounds = [rect];


(lib.t6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.top6();
	this.instance.setTransform(-42,-115);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(4,-107.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-49.5,-136,107,101);
p.frameBounds = [rect];


(lib.t5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.top5();
	this.instance.setTransform(-89,-119);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(4,-107.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-89,-136,191,147);
p.frameBounds = [rect];


(lib.t4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.top4();
	this.instance.setTransform(-36,-116);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(4,-107.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-49.5,-136,107,137);
p.frameBounds = [rect];


(lib.t3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.top3();
	this.instance.setTransform(-52,-119);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(4,-107.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-52,-136,117,147);
p.frameBounds = [rect];


(lib.t2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.top2();
	this.instance.setTransform(-89,-119);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(4,-107.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-89,-136,189,146);
p.frameBounds = [rect];


(lib.t1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.top1();
	this.instance.setTransform(-36,-117);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(4,-107.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-49.5,-136,107,133);
p.frameBounds = [rect];


(lib.shoes_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.semicircular_arrow_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(28,-62,1,1,-45);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(-100,40,1,1,-45);
	this.checkpoint_1.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(-70,-45,1,1,-45);
	this.checkpoint_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_2},{t:this.checkpoint_1},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.semicircular_arrow_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.round_arrow_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// checkpoints
	this.checkpoint_3 = new lib.checkpoint_mc();
	this.checkpoint_3.setTransform(-20,-80);
	this.checkpoint_3.alpha = 0.012;

	this.checkpoint_1 = new lib.checkpoint_mc();
	this.checkpoint_1.setTransform(-20,80);
	this.checkpoint_1.alpha = 0.012;

	this.checkpoint_2 = new lib.checkpoint_mc();
	this.checkpoint_2.setTransform(-80,0,1,1,-90);
	this.checkpoint_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.checkpoint_2},{t:this.checkpoint_1},{t:this.checkpoint_3}]}).wait(1));

	// graph
	this.instance = new lib.round_arrow_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.pet_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.nav_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("ApAECIiygXQA3jcg3j5ICogIIAokCIUVH0I0JH1g");

	// animation
	this.instance = new lib.beam_light_0_mc();
	this.instance.setTransform(-200,0,1,1,30);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(39).to({x:200},20).wait(41));

	// graph
	this.instance_1 = new lib.body_nav_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(100));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Ap7J8QkIkHAAl1QAAl0EIkHQEHkIF0AAQF0AAEIEIQEIEHAAF0QAAF1kIEHQkIEIl0AAQl0AAkHkIg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-90,180.1,180);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.nav_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AjpGBQgjgkgBgyQABgxAjgjIDXjXIjXjWQgjgjgBgxQABgyAjgjQAjgkAxAAQAyAAAkAkIEpEsQAkAjAAAwQAAAxgkAjIkpEtQgkAigyABQgxgBgjgig");

	// animation
	this.instance = new lib.beam_light_0_mc();
	this.instance.setTransform(-200,0,1,1,30);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(39).to({x:200},20).wait(41));

	// graph
	this.instance_1 = new lib.body_nav_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(100));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApXJYIAAyvISvAAIAASvg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(100));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.icound = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.undereye();
	this.instance.setTransform(49.8,57.2,1,1,0,-60,120,49.1,29.3);

	this.instance_1 = new lib.undereye();
	this.instance_1.setTransform(77.8,75.1,1,1,-60,0,0,49,29.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,128,132.4);
p.frameBounds = [rect];


(lib.icolps = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.lpst1();
	this.instance.setTransform(17.9,94.3,1,1,0,0,0,17.8,44.5);

	this.instance_1 = new lib.lpst2();
	this.instance_1.setTransform(17.8,44.5,1,1,0,0,0,17.8,44.5);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1},{t:this.instance}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,36.1,138.8);
p.frameBounds = [rect];


(lib.hint_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.hint_2_mc();
	this.instance.setTransform(-59.6,-12.6,1,1,-55.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:-33.5,x:-36.6,y:-31.6},7).to({rotation:0,x:-0.6,y:-40.6},7).to({rotation:42.2,x:31.4,y:-30.6},8).to({rotation:65.5,x:46.4,y:-15.6},7).to({rotation:42.2,x:31.4,y:-30.6},8).to({rotation:0,x:-0.6,y:-40.6},7).to({rotation:-33.5,x:-36.6,y:-31.6},8).to({rotation:-55.9,x:-59.6,y:-12.6},7).wait(1));

	// graph
	this.instance_1 = new lib.hint_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(60));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-120.5,-80,230.5,160);
p.frameBounds = [rect, new cjs.Rectangle(-116.9,-80,226.9,160), new cjs.Rectangle(-113.3,-80,223.3,160), new cjs.Rectangle(-110,-80,220,160), new cjs.Rectangle(-110,-83.2,220,163.3), new cjs.Rectangle(-110,-86.5,220,166.5), new cjs.Rectangle(-110,-89.5,220,169.6), new cjs.Rectangle(-110,-92.5,220,172.6), new cjs.Rectangle(-110,-93.5,220,173.6), new cjs.Rectangle(-110,-94.2,220,174.2), new cjs.Rectangle(-110,-94.5,220,174.6), new cjs.Rectangle(-110,-94.3,220,174.4), new cjs.Rectangle(-110,-93.9,220,173.9), new cjs.Rectangle(-110,-92.9,220,173), new cjs.Rectangle(-110,-91.7,220,171.8), new cjs.Rectangle(-110,-93.2,220,173.3), new cjs.Rectangle(-110,-94.3,220,174.4), new cjs.Rectangle(-110,-94.9,220,175), new cjs.Rectangle(-110,-95.1,220,175.1), new cjs.Rectangle(-110,-94.7,220,174.8), new cjs.Rectangle(-110,-93.8,220,173.9), new cjs.Rectangle(-110,-92.4,220,172.5), new cjs.Rectangle(-110,-90.6,220,170.7), new cjs.Rectangle(-110,-87.7,220,167.8), new cjs.Rectangle(-110,-84.8,220,164.8), new cjs.Rectangle(-110,-81.5,220,161.5), rect=new cjs.Rectangle(-110,-80,220,160), rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-110,-82.7,220,162.7), new cjs.Rectangle(-110,-85.4,220,165.5), new cjs.Rectangle(-110,-88.1,220,168.1), new cjs.Rectangle(-110,-90.6,220,170.7), new cjs.Rectangle(-110,-92.7,220,172.8), new cjs.Rectangle(-110,-94.2,220,174.2), new cjs.Rectangle(-110,-95,220,175), new cjs.Rectangle(-110,-95.1,220,175.1), new cjs.Rectangle(-110,-94.6,220,174.6), new cjs.Rectangle(-110,-93.4,220,173.5), new cjs.Rectangle(-110,-91.7,220,171.8), new cjs.Rectangle(-110,-92.8,220,172.8), new cjs.Rectangle(-110,-93.6,220,173.7), new cjs.Rectangle(-110,-94.3,220,174.3), rect=new cjs.Rectangle(-110,-94.4,220,174.5), rect, new cjs.Rectangle(-110,-94.1,220,174.2), new cjs.Rectangle(-110,-93.4,220,173.4), new cjs.Rectangle(-110,-92.5,220,172.6), new cjs.Rectangle(-110,-89.5,220,169.6), new cjs.Rectangle(-110,-86.5,220,166.6), new cjs.Rectangle(-110,-83.3,220,163.3), new cjs.Rectangle(-110,-80,220,160), new cjs.Rectangle(-113.3,-80,223.4,160), new cjs.Rectangle(-117,-80,227,160), new cjs.Rectangle(-120.5,-80,230.5,160)];


(lib.headdress_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.hair = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// fringe
	this.fringe = new lib.hairf();
	this.fringe.setTransform(173.5,196.4,1,1,0,0,0,173.5,196.4);

	this.timeline.addTween(cjs.Tween.get(this.fringe).wait(1));

	// earrings
	this.earrings = new lib.earring_all();
	this.earrings.setTransform(434.7,320,1,1,0,0,0,111,64.1);

	this.timeline.addTween(cjs.Tween.get(this.earrings).wait(1));

	// beads
	this.beads = new lib.jewels_all();
	this.beads.setTransform(434.7,465,1,1,0,0,0,111,64.1);

	this.timeline.addTween(cjs.Tween.get(this.beads).wait(1));

	// body
	this.instance = new lib.eyes_blinks();
	this.instance.setTransform(437.7,286.9,0.612,0.612,0,0,0,138.3,136.8);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// blush
	this.blush = new lib.rouge();
	this.blush.setTransform(436.3,260.2,0.612,0.612,0,0,0,147.6,67.3);

	this.timeline.addTween(cjs.Tween.get(this.blush).wait(1));

	// lips
	this.lips = new lib.lipsall();
	this.lips.setTransform(434.3,315.9,0.612,0.612,0,0,0,61.6,33.9);

	this.timeline.addTween(cjs.Tween.get(this.lips).wait(1));

	// shadows
	this.shadows = new lib.shadows_all();
	this.shadows.setTransform(437.7,216.1,0.612,0.612,0,0,0,138.9,37.1);

	this.timeline.addTween(cjs.Tween.get(this.shadows).wait(1));

	// body
	this.instance_1 = new lib.body3_img();
	this.instance_1.setTransform(209,47);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// hair
	this.hair = new lib.hairb();
	this.hair.setTransform(225.8,347.2,1,1,0,0,0,225.8,347.2);

	this.timeline.addTween(cjs.Tween.get(this.hair).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(209,28.2,509.7,722.4);
p.frameBounds = [rect];


(lib.filters_exit_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.filters_body_exit_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.9,scaleY:0.9},19).to({scaleX:1,scaleY:1},30).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-45,-25,90,50);
p.frameBounds = [rect, new cjs.Rectangle(-44.7,-24.8,89.6,49.8), new cjs.Rectangle(-44.5,-24.7,89.1,49.5), new cjs.Rectangle(-44.2,-24.6,88.6,49.2), new cjs.Rectangle(-44,-24.4,88.1,49), new cjs.Rectangle(-43.8,-24.3,87.7,48.7), new cjs.Rectangle(-43.5,-24.2,87.2,48.4), new cjs.Rectangle(-43.3,-24,86.7,48.2), new cjs.Rectangle(-43.1,-23.9,86.2,47.9), new cjs.Rectangle(-42.8,-23.8,85.8,47.7), new cjs.Rectangle(-42.6,-23.6,85.3,47.3), new cjs.Rectangle(-42.3,-23.5,84.8,47.1), new cjs.Rectangle(-42.1,-23.4,84.3,46.8), new cjs.Rectangle(-41.9,-23.2,83.9,46.6), new cjs.Rectangle(-41.6,-23.1,83.4,46.3), new cjs.Rectangle(-41.4,-23,82.9,46.1), new cjs.Rectangle(-41.2,-22.8,82.4,45.8), new cjs.Rectangle(-40.9,-22.7,82,45.6), new cjs.Rectangle(-40.7,-22.6,81.5,45.3), new cjs.Rectangle(-40.5,-22.5,81,45), new cjs.Rectangle(-40.6,-22.5,81.3,45.2), new cjs.Rectangle(-40.7,-22.6,81.6,45.3), new cjs.Rectangle(-40.9,-22.7,81.9,45.5), new cjs.Rectangle(-41,-22.8,82.2,45.7), new cjs.Rectangle(-41.2,-22.9,82.5,45.8), new cjs.Rectangle(-41.3,-22.9,82.8,46), new cjs.Rectangle(-41.5,-23,83.1,46.2), new cjs.Rectangle(-41.6,-23.1,83.4,46.3), new cjs.Rectangle(-41.8,-23.2,83.7,46.5), new cjs.Rectangle(-41.9,-23.3,84,46.7), new cjs.Rectangle(-42.1,-23.4,84.3,46.8), new cjs.Rectangle(-42.2,-23.4,84.6,47), new cjs.Rectangle(-42.4,-23.5,84.9,47.2), new cjs.Rectangle(-42.5,-23.6,85.2,47.3), new cjs.Rectangle(-42.7,-23.7,85.5,47.5), new cjs.Rectangle(-42.8,-23.8,85.8,47.7), new cjs.Rectangle(-43,-23.9,86.1,47.8), new cjs.Rectangle(-43.1,-23.9,86.4,48), new cjs.Rectangle(-43.3,-24,86.7,48.2), new cjs.Rectangle(-43.4,-24.1,87,48.3), new cjs.Rectangle(-43.6,-24.2,87.3,48.5), new cjs.Rectangle(-43.7,-24.3,87.6,48.7), new cjs.Rectangle(-43.9,-24.4,87.9,48.8), new cjs.Rectangle(-44,-24.4,88.2,49), new cjs.Rectangle(-44.2,-24.5,88.5,49.2), new cjs.Rectangle(-44.3,-24.6,88.8,49.3), new cjs.Rectangle(-44.5,-24.7,89.1,49.5), new cjs.Rectangle(-44.6,-24.8,89.4,49.7), new cjs.Rectangle(-44.8,-24.9,89.7,49.8), new cjs.Rectangle(-45,-25,90,50)];


(lib.earrings_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-30,60,60);
p.frameBounds = [rect];


(lib.dr6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.dress6();
	this.instance.setTransform(-210,-135);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(4,-107.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-210,-136,441,417);
p.frameBounds = [rect];


(lib.dr5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.dress5();
	this.instance.setTransform(-90,-123);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(4,-107.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-136,184,313);
p.frameBounds = [rect];


(lib.dr4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.dress4();
	this.instance.setTransform(-68,-119);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(4,-107.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-68,-136,147,225);
p.frameBounds = [rect];


(lib.dr3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.dress3();
	this.instance.setTransform(-73,-117);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(4,-107.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-73,-136,145,429);
p.frameBounds = [rect];


(lib.dr2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.dress2();
	this.instance.setTransform(-123,-118);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(4,-107.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-123,-136,219,310);
p.frameBounds = [rect];


(lib.dr1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.dress1();
	this.instance.setTransform(-103,-120);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger();
	this.instance_1.setTransform(4,-107.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-103,-136,206,272);
p.frameBounds = [rect];


(lib.corner_filters_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// title
	this.instance = new lib.title_filter_mc();
	this.instance.setTransform(14.9,-14.7,1,1,45,0,0,0.6,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.corner_filters_img();
	this.instance_1.setTransform(-90,-90);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-99.3,189.4,189.3);
p.frameBounds = [rect];


(lib.circles_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.circles_2_mc();
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(19).to({alpha:0.5},0).to({scaleX:1.14,scaleY:1.14,alpha:1},5).to({scaleX:1.4,scaleY:1.4},10).to({scaleX:1.54,scaleY:1.54,alpha:0.012},5).wait(1));

	// animation
	this.instance_1 = new lib.circles_2_mc();
	this.instance_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(14).to({alpha:0.5},0).to({scaleX:1.14,scaleY:1.14,alpha:1},5).to({scaleX:1.4,scaleY:1.4},10).to({scaleX:1.54,scaleY:1.54,alpha:0.012},5).wait(6));

	// animation
	this.instance_2 = new lib.circles_2_mc();
	this.instance_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(9).to({alpha:0.5},0).to({scaleX:1.14,scaleY:1.14,alpha:1},5).to({scaleX:1.4,scaleY:1.4},10).to({scaleX:1.54,scaleY:1.54,alpha:0.012},5).wait(11));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-130,-130,260,260);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-133.5,-133.5,267,267), new cjs.Rectangle(-137,-137,274,274), new cjs.Rectangle(-140.5,-140.5,281,281), new cjs.Rectangle(-144,-144,288,288), new cjs.Rectangle(-147.5,-147.5,295,295), new cjs.Rectangle(-151,-151,302,302), new cjs.Rectangle(-154.5,-154.5,309,309), new cjs.Rectangle(-158,-158,316,316), new cjs.Rectangle(-161.5,-161.5,323,323), new cjs.Rectangle(-165,-165,330,330), new cjs.Rectangle(-168.5,-168.5,337,337), new cjs.Rectangle(-172,-172,344,344), new cjs.Rectangle(-175.5,-175.5,351,351), new cjs.Rectangle(-179,-179,358,358), new cjs.Rectangle(-182.5,-182.5,365,365), new cjs.Rectangle(-186,-186,372,372), new cjs.Rectangle(-189.5,-189.5,379,379), new cjs.Rectangle(-193,-193,386,386), new cjs.Rectangle(-196.5,-196.5,393,393), rect=new cjs.Rectangle(-200,-200,400,400), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.circles_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
		this.mouseChildren = false;
		this.mouseEnabled = false;
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// graph
	this.instance = new lib.circles_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-130,-130,260,260);
p.frameBounds = [rect];


(lib.check_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_8 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(8).call(this.frame_8).wait(1));

	// animation
	this.instance = new lib.check_1_mc();
	this.instance.alpha = 0.012;

	this.instance_1 = new lib.check_8_img();
	this.instance_1.setTransform(-50,-50);

	this.instance_2 = new lib.check_7_img();
	this.instance_2.setTransform(-50,-50);

	this.instance_3 = new lib.check_6_img();
	this.instance_3.setTransform(-50,-50);

	this.instance_4 = new lib.check_5_img();
	this.instance_4.setTransform(-50,-50);

	this.instance_5 = new lib.check_4_img();
	this.instance_5.setTransform(-50,-50);

	this.instance_6 = new lib.check_3_img();
	this.instance_6.setTransform(-50,-50);

	this.instance_7 = new lib.check_2_img();
	this.instance_7.setTransform(-50,-50);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{alpha:0.012}}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance,p:{alpha:1}}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.body_hint_filter_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{"en":0,"ru":1,"de":2,"fr":3,"es":4,"pt":5});

	// graph
	this.instance = new lib.hint_filter_en_img();
	this.instance.setTransform(-90,-30);

	this.instance_1 = new lib.hint_filter_ru_img();
	this.instance_1.setTransform(-90,-30);

	this.instance_2 = new lib.hint_filter_de_img();
	this.instance_2.setTransform(-90,-30);

	this.instance_3 = new lib.hint_filter_fr_img();
	this.instance_3.setTransform(-90,-30);

	this.instance_4 = new lib.hint_filter_es_img();
	this.instance_4.setTransform(-90,-30);

	this.instance_5 = new lib.hint_filter_pt_img();
	this.instance_5.setTransform(-90,-30);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).wait(1));

	// decor
	this.instance_6 = new lib.hint_filter_arrow_mc();
	this.instance_6.setTransform(60,60);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(6));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-30,210,150);
p.frameBounds = [rect, rect, rect, rect, rect, rect];


(lib.blush_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-40,80,80);
p.frameBounds = [rect];


(lib.blondie = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pet
	this.pet = new lib.pets();
	this.pet.setTransform(119.2,403.2,1,1,0,0,0,62.6,124.3);

	this.timeline.addTween(cjs.Tween.get(this.pet).wait(1));

	// headdress
	this.headdress = new lib.hat();
	this.headdress.setTransform(40.7,-7.8,1,1,0,0,0,31.4,20.3);

	this.timeline.addTween(cjs.Tween.get(this.headdress).wait(1));

	// bag
	this.bag = new lib.bag();
	this.bag.setTransform(57.3,224.4,1,1,0,0,0,31,66.2);

	this.timeline.addTween(cjs.Tween.get(this.bag).wait(1));

	// top
	this.top = new lib.bar_top();
	this.top.setTransform(14.4,183.6,1,1,0,0,0,103.2,127.8);

	this.timeline.addTween(cjs.Tween.get(this.top).wait(1));

	// bottom
	this.bottom = new lib.bar_bot();
	this.bottom.setTransform(14.4,183.6,1,1,0,0,0,103.2,127.8);

	this.timeline.addTween(cjs.Tween.get(this.bottom).wait(1));

	// dress
	this.dress = new lib.bar_dr();
	this.dress.setTransform(14.4,183.6,1,1,0,0,0,103.2,127.8);

	this.timeline.addTween(cjs.Tween.get(this.dress).wait(1));

	// shoes
	this.shoes = new lib.shoes_all();
	this.shoes.setTransform(23.3,482.9,1,1,0,0,0,32.6,33);

	this.timeline.addTween(cjs.Tween.get(this.shoes).wait(1));

	// fringe
	this.fringe = new lib.hairf();
	this.fringe.setTransform(-29.1,-1.1,0.252,0.252,11.7,0,0,173.8,196.8);

	this.timeline.addTween(cjs.Tween.get(this.fringe).wait(1));

	// body
	this.instance = new lib.eyes_blinks();
	this.instance.setTransform(31.6,34.4,0.154,0.154,11.5,0,0,138.3,136.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// blush
	this.blush = new lib.rouge();
	this.blush.setTransform(32.6,27.7,0.154,0.154,11.5,0,0,148.1,67.3);

	this.timeline.addTween(cjs.Tween.get(this.blush).wait(1));

	// lips
	this.lips = new lib.lipsall();
	this.lips.setTransform(29.3,41.4,0.154,0.154,11.5,0,0,62,33.8);

	this.timeline.addTween(cjs.Tween.get(this.lips).wait(1));

	// shadows
	this.shadows = new lib.shadows_all();
	this.shadows.setTransform(35.1,17,0.154,0.154,11.5,0,0,138.8,37);

	this.timeline.addTween(cjs.Tween.get(this.shadows).wait(1));

	// body
	this.instance_1 = new lib.head1();
	this.instance_1.setTransform(7.3,-24.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// body
	this.instance_2 = new lib.body1();
	this.instance_2.setTransform(-76,30.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// body
	this.instance_3 = new lib.shadow();
	this.instance_3.setTransform(-36.7,475.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// hair
	this.hair = new lib.hairb();
	this.hair.setTransform(-24,38.8,0.252,0.252,11.7,0,0,225.7,347.8);

	this.timeline.addTween(cjs.Tween.get(this.hair).wait(1));

	// headdressSecond
	this.headdressSecond = new lib.hatb();
	this.headdressSecond.setTransform(40.7,-7.8,1,1,0,0,0,31.4,20.3);

	this.timeline.addTween(cjs.Tween.get(this.headdressSecond).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-217.9,-38.7,465.4,567.7);
p.frameBounds = [rect];


(lib.beads_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-30,-30,60,60);
p.frameBounds = [rect];


(lib.barbie_makeup = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.instance = new lib.fringe_makeup();
	this.instance.setTransform(-293,-297.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// body
	this.instance_1 = new lib.eyes_blinks();
	this.instance_1.setTransform(-53.5,125,1,1,0,0,0,138.4,136.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// blush
	this.blush = new lib.rouge();
	this.blush.setTransform(-55.9,81.4,1,1,0,0,0,147.6,67.3);

	this.timeline.addTween(cjs.Tween.get(this.blush).wait(1));

	// lips
	this.lips = new lib.lipsall();
	this.lips.setTransform(-59.1,172.5,1,1,0,0,0,61.6,34);

	this.timeline.addTween(cjs.Tween.get(this.lips).wait(1));

	// shadows
	this.shadows = new lib.shadows_all();
	this.shadows.setTransform(-53.6,9.3,1,1,0,0,0,138.9,36.9);

	this.timeline.addTween(cjs.Tween.get(this.shadows).wait(1));

	// body
	this.instance_2 = new lib.body2_img();
	this.instance_2.setTransform(-308.5,-278.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-308.5,-297.3,617,594.8);
p.frameBounds = [rect];


(lib.barbie_main = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hf
	this.instance = new lib.fringe4();
	this.instance.setTransform(290.4,28.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// earrings
	this.instance_1 = new lib.earrings1_img();
	this.instance_1.setTransform(308.2,255.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// jewels
	this.instance_2 = new lib.jewels_1();
	this.instance_2.setTransform(342,387.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// eyes
	this.instance_3 = new lib.eyes_blinks();
	this.instance_3.setTransform(437.7,286.9,0.612,0.612,0,0,0,138.3,136.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// rouge
	this.instance_4 = new lib.rouge_2();
	this.instance_4.setTransform(345.1,233.5,0.612,0.612);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(1));

	// lips
	this.instance_5 = new lib.lips2();
	this.instance_5.setTransform(396.6,295.2,0.612,0.612);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(1));

	// shad
	this.instance_6 = new lib.shadows_1();
	this.instance_6.setTransform(352.7,193.4,0.612,0.612);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(1));

	// Слой 3
	this.instance_7 = new lib.body3_img();
	this.instance_7.setTransform(209,47);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(1));

	// hb
	this.instance_8 = new lib.hair4();
	this.instance_8.setTransform(331.6,4.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(209,4.8,541.7,629);
p.frameBounds = [rect];


(lib.bag_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.substrate_mc = new lib.remove_1_mc();
	this.substrate_mc.setTransform(0,0,0.5,0.5);

	this.timeline.addTween(cjs.Tween.get(this.substrate_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,40,40);
p.frameBounds = [rect];


(lib.b6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.bottom6();
	this.instance.setTransform(-48.5,-114);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(4,-107.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-49.5,-136,121,188);
p.frameBounds = [rect];


(lib.b5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.bottom5();
	this.instance.setTransform(-37,-121);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(4,-107.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-49.5,-136,107,255);
p.frameBounds = [rect];


(lib.b4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.bottom4();
	this.instance.setTransform(-33.5,-122);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(4,-107.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-49.5,-136,107,330);
p.frameBounds = [rect];


(lib.b3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.bottom3_img();
	this.instance.setTransform(-62,-110);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(4,-107.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-62,-136,140,159);
p.frameBounds = [rect];


(lib.b2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.bottom2();
	this.instance.setTransform(-86,-105);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(4,-107.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-86,-136,184,168);
p.frameBounds = [rect];


(lib.b1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 2
	this.instance = new lib.bottom1();
	this.instance.setTransform(-69,-108);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 1
	this.instance_1 = new lib.hanger2();
	this.instance_1.setTransform(4,-107.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-69,-136,143,128);
p.frameBounds = [rect];


(lib.arrow_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.round_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-180,-180,295,360);
p.frameBounds = [rect];


(lib.arrow_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.arrow_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.semicircular_arrow_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-199,-161,326,300);
p.frameBounds = [rect];


(lib.animation_title_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// title
	this.instance = new lib.title_mc();
	this.instance.setTransform(-0.5,-0.5,1,1,0,0,0,-0.5,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.bg_title_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-195,-180,390,360);
p.frameBounds = [rect];


(lib.animation_for_pointer_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.animation_for_pointer_2_mc();
	this.instance.setTransform(0,0,0.111,0.111);
	this.instance.alpha = 0.012;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(4).to({_off:false},0).to({scaleX:0.22,scaleY:0.22,alpha:0.898},5).to({scaleX:0.89,scaleY:0.89,alpha:0.012},15).to({_off:true},1).wait(35));

	// animation
	this.instance_1 = new lib.animation_for_pointer_2_mc();
	this.instance_1.setTransform(0,0,0.111,0.111);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(9).to({_off:false},0).to({scaleX:0.22,scaleY:0.22,alpha:0.898},5).to({scaleX:0.89,scaleY:0.89,alpha:0.012},15).to({_off:true},1).wait(30));

	// animation
	this.instance_2 = new lib.animation_for_pointer_2_mc();
	this.instance_2.setTransform(0,0,0.111,0.111);
	this.instance_2.alpha = 0.012;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(14).to({_off:false},0).to({scaleX:0.22,scaleY:0.22,alpha:0.898},5).to({scaleX:0.89,scaleY:0.89,alpha:0.012},15).to({_off:true},1).wait(25));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = null;
p.frameBounds = [rect, rect, rect, rect, new cjs.Rectangle(-10,-10,20,20), new cjs.Rectangle(-11.9,-11.9,24,24), new cjs.Rectangle(-13.9,-13.9,28,28), new cjs.Rectangle(-15.9,-15.9,32,32), new cjs.Rectangle(-17.9,-17.9,36,36), new cjs.Rectangle(-20,-20,40,40), new cjs.Rectangle(-23.9,-23.9,48,48), new cjs.Rectangle(-27.9,-27.9,56,56), new cjs.Rectangle(-31.9,-31.9,64,64), new cjs.Rectangle(-35.9,-35.9,72,72), new cjs.Rectangle(-39.9,-39.9,80,80), new cjs.Rectangle(-43.9,-43.9,88,88), new cjs.Rectangle(-47.9,-47.9,96,96), new cjs.Rectangle(-51.9,-51.9,104,104), new cjs.Rectangle(-55.9,-55.9,112,112), new cjs.Rectangle(-59.9,-59.9,120,120), new cjs.Rectangle(-63.9,-63.9,128,128), new cjs.Rectangle(-67.9,-67.9,136,136), new cjs.Rectangle(-71.9,-71.9,144,144), new cjs.Rectangle(-75.9,-75.9,152,152), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-63.9,-63.9,128,128), new cjs.Rectangle(-67.9,-67.9,136,136), new cjs.Rectangle(-71.9,-71.9,144,144), new cjs.Rectangle(-75.9,-75.9,152,152), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-63.9,-63.9,128,128), new cjs.Rectangle(-67.9,-67.9,136,136), new cjs.Rectangle(-71.9,-71.9,144,144), new cjs.Rectangle(-75.9,-75.9,152,152), new cjs.Rectangle(-80,-80,160,160), rect=null, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation_for_pointer_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.animation_for_pointer_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = null;
p.frameBounds = [rect];


(lib.animation_25 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_56 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(56).call(this.frame_56).wait(1));

	// Layer 2
	this.instance = new lib.lpst2();
	this.instance.setTransform(622.8,386.7,1,1,180,0,0,17.8,44.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:210,x:308.8,y:545.7},12).to({scaleX:1,scaleY:1,rotation:194.8,x:348.6,y:575.5},8).to({scaleX:1,scaleY:1,rotation:180,x:396.3,y:585.2},8).to({scaleX:1,scaleY:1,rotation:165.2,x:440,y:574.9},8).to({regY:44.6,scaleX:1,scaleY:1,rotation:150,x:483.8,y:552.6},8).to({regX:17.7,rotation:75,x:483.7,y:634.6},10).to({_off:true},1).wait(2));

	// hf
	this.instance_1 = new lib.hfmakeup0();
	this.instance_1.setTransform(426.3,211.8,1,1,0,0,0,261.9,198.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(57));

	// eyes
	this.instance_2 = new lib.eyes_blinks();
	this.instance_2.setTransform(403.9,435.5,1,1,0,0,0,138.4,136.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(57));

	// Layer 4
	this.instance_3 = new lib.blik3();
	this.instance_3.setTransform(392.2,494.7,1,1,0,0,0,26.8,7.4);
	this.instance_3.alpha = 0.012;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(12).to({_off:false},0).to({alpha:1},32).wait(13));

	// Layer 5
	this.instance_4 = new lib.blik1();
	this.instance_4.setTransform(396.2,458.1,1,1,0,0,0,33.9,4.4);
	this.instance_4.alpha = 0.512;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(57));

	// Layer 3 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("EAK9ArUQjrg2hNgqQhNgqgjgMQgjgMj4ihQnlhYGoqPIK5DUQGDAFEqgiIgthJQhgiuBChrQA2hXDtiDQCVhSDYhaQDKhUDUhHQB6gpAggJQA6gPAdAHQAeAIAbAkQARAXAuBTQA2BiAhBJQBuhaBZhWIARASQBwB3BICCQBVCaAXBYQAiB/gtByQg1CDimCNQizCalLC2QkXCblgBhQlKBclCAWQhgAHhXAAQjLAAicgkg");
	var mask_graphics_1 = new cjs.Graphics().p("EAK9ArUQjrg2hNgqQhNgqgjgMQgjgMj4ihQnlhYGoqPIK5DUQGDAFEqgiIgthJQhgiuBChrQA2hXDtiDQCVhSDYhaQDKhUDUhHQB6gpAggJQA6gPAdAHQAeAIAbAkQARAXAuBTQA2BiAhBJQBuhaBZhWIARASQBwB3BICCQBVCaAXBYQAiB/gtByQg1CDimCNQizCalLC2QkXCblgBhQlKBclCAWQhfAHhYAAQjLAAicgkg");
	var mask_graphics_2 = new cjs.Graphics().p("EAK9ArUQjrg2hNgqQhNgqgjgMQgjgMj4ihQnlhYGoqPIK5DUQGDAFEqgiIgthJQhgiuBChrQA2hXDtiDQCVhSDYhaQDKhUDUhHQB6gpAggJQA6gPAdAHQAeAIAbAkQARAXAuBTQA2BiAhBJQBuhaBZhWIARASQBwB3BICCQBVCaAXBYQAiB/gtByQg1CDimCNQizCalLC2QkXCblgBhQlKBclCAWQhfAHhYAAQjLAAicgkg");
	var mask_graphics_3 = new cjs.Graphics().p("EAK9ArUQjrg2hNgqQhNgqgjgMQgjgMj4ihQnlhYGoqPIK5DUQGDAFEqgiIgthJQhgiuBChrQA2hXDtiDQCVhSDYhaQDKhUDUhHQB6gpAggJQA6gPAdAHQAeAIAbAkQARAXAuBTQA2BiAhBJQBuhaBZhWIARASQBwB3BICCQBVCaAXBYQAiB/gtByQg1CDimCNQizCalLC2QkXCblgBhQlKBclCAWQhfAHhYAAQjLAAicgkg");
	var mask_graphics_4 = new cjs.Graphics().p("EAK9ArUQjrg2hNgqQhNgqgjgMQgjgMj4ihQnlhYGoqPIK5DUQGDAFEqgiIgthJQhgiuBChrQA2hXDtiDQCVhSDYhaQDKhUDUhHQB6gpAggJQA6gPAdAHQAeAIAbAkQARAXAuBTQA2BiAhBJQBuhaBZhWIARASQBwB3BICCQBVCaAXBYQAiB/gtByQg1CDimCNQizCalLC2QkXCblgBhQlKBclCAWQhfAHhYAAQjLAAicgkg");
	var mask_graphics_5 = new cjs.Graphics().p("EAK9ArUQjrg2hNgqQhNgqgjgMQgjgMj4ihQnlhYGoqPIK5DUQGDAFEqgiIgthJQhgiuBChrQA2hXDtiDQCVhSDYhaQDKhUDUhHQB6gpAggJQA6gPAdAHQAeAIAbAkQARAXAuBTQA2BiAhBJQBuhaBZhWIARASQBwB3BICCQBVCaAXBYQAiB/gtByQg1CDimCNQizCalLC2QkXCblgBhQlKBclCAWQhfAHhYAAQjLAAicgkg");
	var mask_graphics_6 = new cjs.Graphics().p("EAK9ArUQjrg2hNgqQhNgqgjgMQgjgMj4ihQnlhYGoqPIK5DUQGDAFEqgiIgthJQhgiuBChrQA2hXDtiDQCVhSDYhaQDKhUDUhHQB6gpAggJQA6gPAdAHQAeAIAbAkQARAXAuBTQA2BiAhBJQBuhaBZhWIARASQBwB3BICCQBVCaAXBYQAiB/gtByQg1CDimCNQizCalLC2QkXCblgBhQlKBclCAWQhfAHhYAAQjLAAicgkg");
	var mask_graphics_7 = new cjs.Graphics().p("EAK9ArUQjrg2hNgqQhNgqgjgMQgjgMj4ihQnlhYGoqPIK5DUQGDAFEqgiIgthJQhgiuBChrQA2hXDtiDQCVhSDYhaQDKhUDUhHQB6gpAggJQA6gPAdAHQAeAIAbAkQARAXAuBTQA2BiAhBJQBuhaBZhWIARASQBwB3BICCQBVCaAXBYQAiB/gtByQg1CDimCNQizCalLC2QkXCblgBhQlKBclCAWQhfAHhYAAQjLAAicgkg");
	var mask_graphics_8 = new cjs.Graphics().p("EAK9ArUQjrg2hNgqQhNgqgjgMQgjgMj4ihQnlhYGoqPIK5DUQGDAFEqgiIgthJQhgiuBChrQA2hXDtiDQCVhSDYhaQDKhUDUhHQB6gpAggJQA6gPAdAHQAeAIAbAkQARAXAuBTQA2BiAhBJQBuhaBZhWIARASQBwB3BICCQBVCaAXBYQAiB/gtByQg1CDimCNQizCalLC2QkXCblgBhQlKBclCAWQhfAHhYAAQjLAAicgkg");
	var mask_graphics_9 = new cjs.Graphics().p("EAK9ArUQjrg2hNgqQhNgqgjgMQgjgMj4ihQnlhYGoqPIK5DUQGDAFEqgiIgthJQhgiuBChrQA2hXDtiDQCVhSDYhaQDKhUDUhHQB6gpAggJQA6gPAdAHQAeAIAbAkQARAXAuBTQA2BiAhBJQBuhaBZhWIARASQBwB3BICCQBVCaAXBYQAiB/gtByQg1CDimCNQizCalLC2QkXCblgBhQlKBclCAWQhfAHhYAAQjLAAicgkg");
	var mask_graphics_10 = new cjs.Graphics().p("EAK9ArUQjrg2hNgqQhNgqgjgMQgjgMj4ihQnlhYGoqPIK5DUQGDAFEqgiIgthJQhgiuBChrQA2hXDtiDQCVhSDYhaQDKhUDUhHQB6gpAggJQA6gPAdAHQAeAIAbAkQARAXAuBTQA2BiAhBJQBuhaBZhWIARASQBwB3BICCQBVCaAXBYQAiB/gtByQg1CDimCNQizCalLC2QkXCblgBhQlKBclCAWQhfAHhYAAQjLAAicgkg");
	var mask_graphics_11 = new cjs.Graphics().p("EAK9ArUQjrg2hNgqQhNgqgjgMQgjgMj4ihQnlhYGoqPIK5DUQGDAFEqgiIgthJQhgiuBChrQA2hXDtiDQCVhSDYhaQDKhUDUhHQB6gpAggJQA6gPAdAHQAeAIAbAkQARAXAuBTQA2BiAhBJQBuhaBZhWIARASQBwB3BICCQBVCaAXBYQAiB/gtByQg1CDimCNQizCalLC2QkXCblgBhQlKBclCAWQhfAHhYAAQjLAAicgkg");
	var mask_graphics_12 = new cjs.Graphics().p("EAK9ArUQjrg2hNgqQhNgqgjgMQgjgMj4ihQnlhYGoqPIK5DUQGDAFEqgiIgthJQhgiuBChrQA2hXDtiDQCVhSDYhaQDKhUDUhHQB6gpAggJQA6gPAdAHQAeAIAbAkQARAXAuBTQA2BiAhBJQBuhaBZhWIARASQBwB3BICCQBVCaAXBYQAiB/gtByQg1CDimCNQizCalLC2QkXCblgBhQlKBclCAWQhgAHhXAAQjLAAicgkg");
	var mask_graphics_13 = new cjs.Graphics().p("EAMCArWQjtguhOgnQhOgngkgLQgjgLkAiYQnlhHGRqdIK/C8QGDgJEpgtIgwhHQhmirA+htQAzhYDoiMQCShXDVhiQDGhbDShOQB4guAggKQA5gRAeAHQAeAGAcAkQASAWAwBRQA6BgAjBIQBrheBXhYIARAQQB0BzBNB/QBaCXAaBYQAmB+gpBzQgwCFihCTQitCflEDCQkSCllcBtQlHBnlAAiQiKAPh4AAQieAAh/gZg");
	var mask_graphics_14 = new cjs.Graphics().p("EANJArXQjugmhQgkQhPglgkgKQgkgJkEiPQnog2F4qqILGCiQGCgWEog3IgzhGQhsimA7hwQAvhaDkiTQCOhdDRhpQDDhiDPhWQB2gxAggLQA4gTAeAFQAfAFAdAjQASAVA0BQQA9BeAmBGQBnhhBThcIASAQQB4BvBRB9QBgCTAdBXQArB8gmB1QgrCGibCZQioClk9DNQkMCulYB6QlCByk/AuQiwAYiUAAQh2AAhlgPg");
	var mask_graphics_15 = new cjs.Graphics().p("EAOSArVQjvgdhRghQhRgigkgJQgkgIkJiGQnpgkFeq3ILMCJQGCgjEkhCIg0hEQhyijA3hxQAshcDeibQCLhhDNhxQC/hoDMhdQB1g2AfgMQA3gVAfAEQAeAEAfAiQASAUA3BOQBABcAoBFQBkhlBQheIASAPQB9BqBVB6QBkCQAhBVQAvB7giB2QgmCIiWCeQiiCrk1DYQkFC3lUCGQk+B+k9A4QjSAlisAAQhUAAhMgJg");
	var mask_graphics_16 = new cjs.Graphics().p("EAPdArSQjwgUhSgfQhSgfgkgHQglgHkNh8QnqgTFFrDILRBwQF/gxEjhMIg4hCQh3ifAzhzQAphdDYijQCIhmDIh4QC8hvDIhkQBzg6AfgNQA2gXAfADQAeADAgAhQATAUA6BLQBDBaArBDQBghoBMhhIATAPQCABlBZB3QBqCMAjBUQAzB5gcB4QgiCIiQCjQicCxktDjQj/DAlOCSQk6CIk7BEQjxA0i/AAQg4AAg0gFg");
	var mask_graphics_17 = new cjs.Graphics().p("EAQqArOQjxgMhTgcQhTgcgkgGQglgGkShyQnqgCEsrOILUBXQF+g/EfhWIg5hAQh9iaAuh1QAmheDSirQCEhrDFh+QC3h2DEhrQBxg+AegOQA2gZAfACQAeADAhAfQAUATA8BJQBGBXAuBCQBchrBJhkIATAOQCEBhBdB0QBvCIAmBTQA3B3gZB4QgdCKiKCoQiVC2klDtQj4DJlJCdQk0CUk4BPQkOBDjQAAQgfAAgdgBg");
	var mask_graphics_18 = new cjs.Graphics().p("EAR4ArIQjwgEhUgYQhUgaglgEQglgFkVhoQnqAPETrXILWA9QF7hMEchhIg8g+QiCiVAqh2QAjhgDMiyQCAhvC/iGQC0h8DAhyQBuhBAegQQA1gaAfABQAeABAiAeQAVASA+BIQBKBUAvBBQBZhvBFhmIAUANQCHBcBhBwQBzCFApBRQA8B1gVB5QgYCLiECtQiOC6kdD4QjxDRlDCpQkuCek1BaQkoBVjfAAIgRAAg");
	var mask_graphics_19 = new cjs.Graphics().p("EAODAqvQhVgWglgDQgkgDkZhfQnpAhD5rhILXAkQF4haEZhqIg+g8QiHiQAmh4QAfhhDFi5QB8h0C7iLQCviDC8h4QBshGAdgQQA0gdAfAAQAeAAAjAdQAWASBABFQBNBSAxA+QBVhyBChoIAUANQCKBXBlBtQB4CAAsBQQA/BzgQB5QgTCMh+CxQiIC/kTECQjpDak9CzQkpCpkyBlQkvBjjlAFIhTAAQitAAhFgSg");
	var mask_graphics_20 = new cjs.Graphics().p("EAPVAqxQhWgTgkgCQglgCkdhVQnpAyDhrpILYAKQF1hmEUh1IhAg5QiMiMAih5QAbhiC/i/QB4h4C2iTQCqiIC4h/QBphJAdgSQAygeAfgBQAfgBAkAbQAWARBDBDQBPBPA0A9QBQh1A+hqIAVALQCNBTBoBpQB9B8AuBOQBEBwgMB6QgOCNh4C1QiBDEkKELQjhDik2C/QkjCzkuBvQkrBujlAMQhjAGhJAAQhnAAgygLg");
	var mask_graphics_21 = new cjs.Graphics().p("EAP1AqwQhWgSglgBQglgBkehQQnoA7DUrtILYgDQFzhtESh5IhBg5QiOiJAgh6QAZhiC8jDQB1h6C0iVQCniMC2iCQBohLAcgSQAygfAfgCQAfgBAkAaQAWARBFBCQBQBNA1A8QBPh2A8hsIAUAMQCPBQBqBnQB/B6AwBNQBFBvgJB7QgMCMh1C3Qh9DHkGEQQjdDlkzDEQkfC5ksB0QkqBzjkARQh4AIhSAAQhRAAgqgIg");
	var mask_graphics_22 = new cjs.Graphics().p("EAQVAquQhWgQglgBQglAAkfhLQnnBDDGrwILYgQQFxhzEQh+IhBg3QiRiHAdh6QAYhjC4jGQB0h8CxiZQCliOCziGQBnhNAcgSQAxggAfgCQAfgCAlAaQAWAQBFBAQBSBNA2A7QBNh4A6htIAVAMQCQBNBsBlQCBB4AxBMQBHBugHB7QgKCMhxC6Qh6DJkBEUQjZDpkvDKQkcC9kqB6QkoB4jjAUQiLANhXAAQhAAAgkgHg");
	var mask_graphics_23 = new cjs.Graphics().p("EAQ2AqsQhXgOglAAQglAAkghGQnmBMC6r0ILXgdQFvh6EOiCIhDg2QiTiEAch7QAWhjC0jKQByh+CuibQCiiRCxiJQBmhPAbgTQAxghAfgCQAfgDAlAaQAXAPBGBAQBTBKA4A6QBKh5A4htIAVALQCRBLBvBjQCCB1AzBMQBJBtgFB6QgHCNhuC7Qh3DLj8EZQjVDtkrDPQkZDCkoB/QkmB9jjAZQiZARhbAAQgyAAgfgGg");
	var mask_graphics_24 = new cjs.Graphics().p("EARXAqqQhXgNglABQglAAkhhAQnlBUCsr3ILYgpQFsiBEMiHIhEg1QiViBAZh8QAVhjCxjNQBviACrifQCgiTCviMQBkhRAbgTQAxgiAegDQAfgDAlAZQAYAPBHA+QBVBJA4A6QBIh7A2huIAWAKQCSBJBwBhQCFBzA0BLQBLBrgDB7QgFCNhrC9QhzDNj3EdQjRDxkoDUQkVDHkmCEQkjCCjjAdQinAVhcAAQgoAAgagEg");
	var mask_graphics_25 = new cjs.Graphics().p("EAR5AqoQhXgMglABQglACkjg8QnjBdCfr6ILWg2QFriHEJiMIhEgzQiYh/AXh8QAThkCtjQQBtiCCpihQCdiXCsiPQBjhSAbgUQAwgiAegEQAfgEAmAYQAXAPBJA9QBWBIA5A4QBGh8A0hvIAWAKQCTBGByBfQCHBxA1BKQBNBqgBB7QgCCMhnDAQhwDPjyEhQjMD1klDZQkSDMkjCJQkhCHjjAhQiyAaheAAQgfAAgVgDg");
	var mask_graphics_26 = new cjs.Graphics().p("EASbAqlQhXgKglACQglACkkg3QnhBlCRr9ILWhCQFoiNEHiQIhGgzQiah8AVh8QARhlCqjSQBriEClilQCbiZCqiSQBhhUAbgUQAvgkAegEQAfgEAmAXQAYAPBKA7QBXBHA6A3QBEh9AyhxIAWAKQCVBEBzBdQCJBuA2BJQBPBpABB7QABCNhkDBQhsDQjtEmQjJD4kgDfQkPDQkgCOQkfCNjiAkQi9AfhdAAQgYAAgSgCg");
	var mask_graphics_27 = new cjs.Graphics().p("EAS9AqiQhXgJglADQglADkkgyQngBuCEsAILUhPQFmiTEEiVIhGgxQich6ATh9QAPhkCmjWQBpiGCiinQCYicCniVQBghWAagUQAvglAegEQAfgFAnAXQAYAOBLA6QBYBFA7A2QBCh+AwhxIAWAJQCWBBB1BbQCKBsA4BIQBRBnADB7QADCNhhDDQhoDSjoEqQjED8kcDjQkLDWkeCTQkdCRjhApQjGAjhdAAQgSAAgPgBg");
	var mask_graphics_28 = new cjs.Graphics().p("EATgAqfQhXgHglADQglADklgsQneB2B3sCILThcQFjiZEBiaIhHgwQieh3AQh9QAOhlCijYQBmiICgiqQCVifCliYQBehXAagVQAuglAegFQAfgGAnAWQAYAOBMA5QBZBDA8A1QBAh/AvhyIAWAJQCXA+B2BZQCNBqA5BHQBSBmAGB7QAFCMhdDFQhlDUjiEuQjAD/kZDpQkHDakbCYQkaCWjgAtQjOAohdAAIgZAAg");
	var mask_graphics_29 = new cjs.Graphics().p("EAT/AqZQhXgGglAEQglAEkmgoQncB9BrsDILRhoQFhifD/idIhIgvQigh1APh8QAMhmCfjbQBkiJCditQCTihCiiaQBdhZAZgVQAugmAegGQAegGAoAWQAYANBNA4QBbBCA8A0QA+iAAthzIAWAJQCYA8B4BXQCOBnA6BGQBUBlAHB6QAICNhaDGQhhDWjeExQi8ECkVDtQkEDekZCdQkXCbjgAwQjUAthcAAIgTAAg");
	var mask_graphics_30 = new cjs.Graphics().p("EANXAp0QnaCEBfsFILQhyQFeilD9ihIhJguQiihyANh9QAKhmCcjdQBiiLCaivQCQijCgidQBchaAZgWQAtgnAegGQAegGAoAUQAYANBOA3QBcBAA9A0QA8iBArh0IAWAIQCZA6B5BVQCQBlA7BGQBWBjAJB6QAKCNhXDHQheDYjZE1Qi4EFkRDxQkADikXChQkVCfjfAzQjrA3hXgFQhYgEgkAEIgMABQg6AAkGgfg");
	var mask_graphics_31 = new cjs.Graphics().p("EAN2ApzQnXCMBSsGILOh+QFciqD6ilIhJgtQikhvALh+QAJhlCYjgQBfiMCYiyQCOimCdifQBahcAZgWQAsgnAegHQAegHApAVQAZAMBOA2QBcA+A/AzQA6iCAph1IAWAIQCaA4B7BTQCRBjA8BEQBYBiALB7QALCMhUDJQhaDZjUE4Qi0EIkND1Qj9DmkUCmQkTCjjeA3QjqA6hXgDQhYgDglAFIgPABQg+AAj/gbg");
	var mask_graphics_32 = new cjs.Graphics().p("AIHf9ILMiJQFZivD4ipIhKgsQimhtAJh9QAHhmCVjiQBeiOCUi0QCMioCaiiQBZhcAZgXQArgoAegHQAegIApAUQAZAMBPA0QBdA+BAAxQA3iDAoh1IAWAIQCbA1B8BRQCTBhA9BDQBZBhANB6QAOCMhRDKQhXDbjPE7QiwELkKD5Qj5DqkSCqQkPCojeA6QjoA+hYgCQhYgBgkAFQglAGkogaQhLAXg9AAQlCAAA7qMg");
	var mask_graphics_33 = new cjs.Graphics().p("AIef/ILKiUQFWi0D1iuIhLgqQinhqAHh+QAFhmCSjkQBbiQCSi2QCIiqCZikQBXheAYgYQArgoAegIQAegIApATQAZAMBQAzQBeA8BAAxQA2iEAlh2IAXAIQCcAyB9BQQCUBeA/BCQBaBgAPB5QAQCMhODMQhTDbjLE/QirENkGD+Qj2DukPCuQkNCsjcA+QjoBBhYAAQhXAAglAGQgkAGkogWQhOAag/AAQk9AAAxqIg");
	var mask_graphics_34 = new cjs.Graphics().p("EAI1AgBILHifQFUi6DyixIhLgpQiphoAFh+QAEhmCNjmQBZiRCQi5QCFisCWimQBWhgAYgXQAqgqAegIQAdgIAqASQAZAMBRAxQBfA7BBAvQAziEAkh2IAXAGQCcAwB/BOQCVBcBABCQBcBdARB6QASCMhLDMQhQDdjFFCQinEQkCECQjyDykMCyQkLCwjbBBQjnBFhYABQhYABgkAHQgkAHkpgRQhQAchBAAQk4AAAnqEg");
	var mask_graphics_35 = new cjs.Graphics().p("EAJMAgDILFiqQFRi/Dvi1IhMgoQiqhlADh+QAChmCKjpQBXiSCMi7QCDiuCUipQBUhhAXgYQAqgqAegJQAdgIAqASQAZALBSAwQBgA5BCAuQAxiFAih1IAXAHQCdArB/BMQCYBaBABAQBdBdATB5QAVCMhIDNQhMDejBFFQijETj+EGQjuD1kJC3QkIC0jaBFQjmBIhYADQhXACglAHQgkAIkpgNQhSAfhDAAQkzAAAcqAg");
	var mask_graphics_36 = new cjs.Graphics().p("EAJkAgFILDi1QFNjFDti4IhNgnQishjABh+QABhmCGjrQBViTCJi9QCBiwCQirQBThjAXgYQApgrAdgJQAegJAqARQAZALBTAvQBhA4BCAtQAviGAgh1IAXAGQCeArCBBIQCZBXBBA/QBfBbAUB5QAXCMhEDOQhJDgi8FIQieEVj6EJQjqD6kHC6QkFC5jZBIQjlBMhXAEQhYAEgkAHQgkAIkpgHQhVAghFAAQkuAAASp7g");
	var mask_graphics_37 = new cjs.Graphics().p("EAJ9AgHIK/jAQFLjKDqi8IhOgmQiuhgAAh+QgBhmCDjtQBSiVCGi/QB+iyCOitQBRhkAXgZQAogrAdgKQAegHAqAOQAaALBTAtQBiA3BDAsQAtiHAeh2IAXAGQCfApCBBFQCbBVBCA/QBgBZAXB5QAZCLhBDQQhGDgi2FLQibEYj1ENQjnD9kDC/QkCC8jZBMQjjBPhYAFQhXAGgkAIQgkAIkpgCQhYAjhGAAQkpAAAIp3g");
	var mask_graphics_38 = new cjs.Graphics().p("EAKWAgJIK8jMQFHjPDni/IhOglQivhdgCh+QgDhmB/jvQBQiWCEjBQB7i0CLiwQBPhlAXgZQAngqAdgKQAegKAqAQQAaAKBUAqQBjA1BDArQAriHAdh3IAXAGQCfAmCDBGQCbBQBEA+QBhBYAZB4QAbCKg+DRQhCDiixFOQiWEZjyESQjiEBkBDCQj/DBjXBOQjiBThYAHQhXAHgkAJQgkAJkpABQhZAmhIAAQkmAAgBpyg");
	var mask_graphics_39 = new cjs.Graphics().p("EAKvAgKIK6jWQFEjUDkjDIhPgjQixhbgEh+QgEhmB7jxQBNiXCBjDQB4i2CJiyQBOhmAVgaQAogqAcgLQAdgKArAPQAaAJBVAqQBjAzBFAqQApiGAah5IAXAFQCgAkCEBDQCdBPBEA8QBjBWAaB4QAeCKg7DSQg/DjisFQQiREcjtEWQjfEEj9DGQj8DFjWBSQjhBXhXAIQhYAIgkAJQgjAKkpAGQhcAohJAAQkhAAgMpug");
	var mask_graphics_40 = new cjs.Graphics().p("EALJAgMIK2jhQFBjZDhjHIhPgiQiyhYgHh9QgGhmB4jzQBLiZB+jFQB1i4CFi0QBNhnAVgYQAngtAdgLQAcgLArAPQAbAJBVApQBkAwBFApQAniHAYh5IAYAFQCgAhCFBCQCeBNBGA5QBkBVAcB4QAfCKg3DSQg7DkinFTQiNEfjpEYQjaEIj7DLQj5DIjUBWQjgBZhXAKQhXAJgkAKQgjAKkpALQheArhLAAQkdAAgVppg");
	var mask_graphics_41 = new cjs.Graphics().p("EALkAgOIKyjsQE9jeDejLIhPggQi0hVgIh+QgIhmB0j1QBJiZB6jIQBzi5CCi2QBLhnAVgaQAmguAdgLQAcgLAsANQAaAJBWApQBlAuBFAoQAliIAXh5IAXAEQChAfCGA/QCfBLBHA5QBlBTAeB3QAiCJg0DUQg4DkihFWQiJEhjkEcQjWELj4DPQj2DMjTBZQjeBdhXALQhXALgkAKQgjALkpAQQhfAthNAAQkZAAgepkg");
	var mask_graphics_42 = new cjs.Graphics().p("EAL+AgPIKvj2QE6jjDbjOIhQggQi1hSgLh9QgIhmBwj3QBGibB3jJQBwi7CAi4QBJhoAVgaQAkgvAdgLQAcgMAsANQAaAIBXAnQBmAvBGAlQAiiIAVh6IAYAEQChAcCHA9QCgBJBIA5QBmBQAgB3QAkCIgxDUQg0DmicFYQiEEjjgEgQjSEOj0DTQjzDQjSBcQjcBhhXAMQhXAMgjALQgkALkoAVQhhAwhOAAQkWAAgopgg");
	var mask_graphics_43 = new cjs.Graphics().p("EAMaAgRIKrkCQE2jnDXjSIhQgeQi2hPgNh+QgKhlBsj5QBEicB0jLQBti9B9i6QBHhpAVgaQAkgvAcgMQAcgNAsANQAbAHBXAmQBmAtBHAmQAhiLASh6IAYAEQCiAaCIA7QChBGBIA4QBoBOAiB2QAmCIgtDVQgxDniXFaQh/EljcEkQjNERjxDXQjwDUjQBfQjbBkhXAOQhXANgjAMQgjAMkoAYQhjAzhPAAQkTAAgwpag");
	var mask_graphics_44 = new cjs.Graphics().p("EAM2AgTIKnkMQEyjtDUjVIhRgdQi3hMgOh9QgMhmBoj6QBBidBxjNQBqi/B6i8QBGhqAUgaQAjgwAdgNQAcgMArALQAbAIBYAkQBnArBIAlQAeiLARh6IAXADQCiAXCJA5QCjBEBJA3QBpBOAkB0QAoCHgqDWQgtDniRFdQh7EnjXEnQjKEVjtDaQjtDXjOBjQjaBohWAPQhXAOgjANQgjAMkoAdQhkA2hRAAQkPAAg5pVg");
	var mask_graphics_45 = new cjs.Graphics().p("EAM2AgTIKnkMQEyjtDUjVIhRgdQi3hMgOh9QgMhmBoj6QBBidBxjNQBqi/B6i8QBGhqAUgaQAjgwAdgNQAcgMArALQAbAIBYAkQBnArBIAlQAeiLARh6IAXADQCiAXCJA5QCjBEBJA3QBpBOAkB0QAoCHgqDWQgtDniRFdQh7EnjXEnQjKEVjtDaQjtDXjOBjQjaBohWAPQhXAOgjANQgjAMkoAdQhkA2hRAAQkPAAg5pVg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:328.1,y:280.9}).wait(1).to({graphics:mask_graphics_1,x:328.1,y:280.9}).wait(1).to({graphics:mask_graphics_2,x:328.1,y:280.9}).wait(1).to({graphics:mask_graphics_3,x:328.1,y:280.9}).wait(1).to({graphics:mask_graphics_4,x:328.1,y:280.9}).wait(1).to({graphics:mask_graphics_5,x:328.1,y:280.9}).wait(1).to({graphics:mask_graphics_6,x:328.1,y:280.9}).wait(1).to({graphics:mask_graphics_7,x:328.1,y:280.9}).wait(1).to({graphics:mask_graphics_8,x:328.1,y:280.9}).wait(1).to({graphics:mask_graphics_9,x:328.1,y:280.9}).wait(1).to({graphics:mask_graphics_10,x:328.1,y:280.9}).wait(1).to({graphics:mask_graphics_11,x:328.1,y:280.9}).wait(1).to({graphics:mask_graphics_12,x:328.1,y:280.9}).wait(1).to({graphics:mask_graphics_13,x:331,y:279.9}).wait(1).to({graphics:mask_graphics_14,x:333.8,y:279.1}).wait(1).to({graphics:mask_graphics_15,x:336.6,y:278.3}).wait(1).to({graphics:mask_graphics_16,x:339.2,y:277.5}).wait(1).to({graphics:mask_graphics_17,x:341.9,y:276.8}).wait(1).to({graphics:mask_graphics_18,x:344.4,y:276.1}).wait(1).to({graphics:mask_graphics_19,x:346.9,y:275.4}).wait(1).to({graphics:mask_graphics_20,x:349.3,y:274.8}).wait(1).to({graphics:mask_graphics_21,x:349.6,y:274.5}).wait(1).to({graphics:mask_graphics_22,x:349.9,y:274.1}).wait(1).to({graphics:mask_graphics_23,x:350.2,y:273.8}).wait(1).to({graphics:mask_graphics_24,x:350.4,y:273.5}).wait(1).to({graphics:mask_graphics_25,x:350.7,y:273.1}).wait(1).to({graphics:mask_graphics_26,x:350.9,y:272.8}).wait(1).to({graphics:mask_graphics_27,x:351.1,y:272.4}).wait(1).to({graphics:mask_graphics_28,x:351.2,y:272}).wait(1).to({graphics:mask_graphics_29,x:351.4,y:271.4}).wait(1).to({graphics:mask_graphics_30,x:351.5,y:270.7}).wait(1).to({graphics:mask_graphics_31,x:351.6,y:270.2}).wait(1).to({graphics:mask_graphics_32,x:351.6,y:269.8}).wait(1).to({graphics:mask_graphics_33,x:351.7,y:269.6}).wait(1).to({graphics:mask_graphics_34,x:351.8,y:269.3}).wait(1).to({graphics:mask_graphics_35,x:351.8,y:269.1}).wait(1).to({graphics:mask_graphics_36,x:351.9,y:268.9}).wait(1).to({graphics:mask_graphics_37,x:351.9,y:268.6}).wait(1).to({graphics:mask_graphics_38,x:351.9,y:268.3}).wait(1).to({graphics:mask_graphics_39,x:352,y:268.1}).wait(1).to({graphics:mask_graphics_40,x:352,y:267.8}).wait(1).to({graphics:mask_graphics_41,x:352,y:267.4}).wait(1).to({graphics:mask_graphics_42,x:352,y:267.1}).wait(1).to({graphics:mask_graphics_43,x:352,y:266.8}).wait(1).to({graphics:mask_graphics_44,x:352,y:266.5}).wait(1).to({graphics:mask_graphics_45,x:352,y:266.5}).wait(12));

	// cracks
	this.instance_5 = new lib.cracks();
	this.instance_5.setTransform(395.3,480.1,1,1,0,0,0,40.6,28.1);

	this.instance_5.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(57));

	// lips
	this.instance_6 = new lib.lips00();
	this.instance_6.setTransform(398.4,483,1,1,0,0,0,61.6,34);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(57));

	// shad
	this.instance_7 = new lib.shad00();
	this.instance_7.setTransform(404,326.8,1,1,0,0,0,123.8,29.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(57));

	// body
	this.instance_8 = new lib.blondie_makeup();
	this.instance_8.setTransform(87.7,260.1,1,1,0,0,0,125.7,260.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(57));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(225.5,-31.7,415.1,631.8);
p.frameBounds = [rect, new cjs.Rectangle(225.5,-31.7,392.7,631.8), new cjs.Rectangle(225.5,-31.7,370.8,631.8), rect=new cjs.Rectangle(225.5,-31.7,360,631.8), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(225.5,-31.7,360,632.7), new cjs.Rectangle(225.5,-31.7,360,636.4), new cjs.Rectangle(225.5,-31.7,360,640.2), new cjs.Rectangle(225.5,-31.7,360,643.9), new cjs.Rectangle(225.5,-31.7,360,647.5), new cjs.Rectangle(225.5,-31.7,360,651.2), new cjs.Rectangle(225.5,-31.7,360,654.8), new cjs.Rectangle(225.5,-31.7,360,655.7), new cjs.Rectangle(225.5,-31.7,360,656.7), new cjs.Rectangle(225.5,-31.7,360,657.7), new cjs.Rectangle(225.5,-31.7,360,658.5), new cjs.Rectangle(225.5,-31.7,360,659.3), new cjs.Rectangle(225.5,-31.7,360,660), new cjs.Rectangle(225.5,-31.7,360,660.8), new cjs.Rectangle(225.5,-31.7,360,661.4), new cjs.Rectangle(225.5,-31.7,360,660.7), new cjs.Rectangle(225.5,-31.7,360,659.9), new cjs.Rectangle(225.5,-31.7,360,659.1), new cjs.Rectangle(225.5,-31.7,360,658.2), new cjs.Rectangle(225.5,-31.7,360,657.4), new cjs.Rectangle(225.5,-31.7,360,656.4), new cjs.Rectangle(225.5,-31.7,360,655.3), new cjs.Rectangle(225.5,-31.7,360,654.3), new cjs.Rectangle(225.5,-31.7,360,651.6), new cjs.Rectangle(225.5,-31.7,360,649), new cjs.Rectangle(225.5,-31.7,360,646.3), new cjs.Rectangle(225.5,-31.7,360,643.5), new cjs.Rectangle(225.5,-31.7,360,640.7), new cjs.Rectangle(225.5,-31.7,360,637.8), new cjs.Rectangle(225.5,-31.7,360,634.9), new cjs.Rectangle(225.5,-31.7,360,632), new cjs.Rectangle(225.5,-31.7,360,639), new cjs.Rectangle(225.5,-31.7,360,645.2), new cjs.Rectangle(225.5,-31.7,360,650.4), new cjs.Rectangle(225.5,-31.7,360,655.3), new cjs.Rectangle(225.5,-31.7,360,659.3), new cjs.Rectangle(225.5,-31.7,360,662.6), new cjs.Rectangle(225.5,-31.7,360,665.6), new cjs.Rectangle(225.5,-31.7,360,668.2), new cjs.Rectangle(225.5,-31.7,360,687.9), new cjs.Rectangle(225.5,-31.7,360,707.9), rect=new cjs.Rectangle(225.5,-31.7,360,631.8), rect];


(lib.animation_24 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_53 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(53).call(this.frame_53).wait(1));

	// Layer 2
	this.instance = new lib.lpst2();
	this.instance.setTransform(630.9,274.7,1,1,0,0,0,17.8,44.5);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:150,x:398.4,y:534.8},13).to({scaleX:1,scaleY:1,rotation:165.2,x:403.7,y:536.7},10).to({scaleX:1,scaleY:1,rotation:175.7,x:407.4,y:548.4},7).to({rotation:181.5,x:409.5,y:540.7},4).to({regY:44.6,rotation:195,x:414.3,y:546.1},9).to({regY:44.5,rotation:180,x:622.8,y:386.7},10).wait(1));

	// hf
	this.instance_1 = new lib.hfmakeup0();
	this.instance_1.setTransform(426.3,211.8,1,1,0,0,0,261.9,198.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(54));

	// eyes
	this.instance_2 = new lib.eyes_blinks();
	this.instance_2.setTransform(403.9,435.5,1,1,0,0,0,138.4,136.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(54));

	// Layer 5
	this.instance_3 = new lib.blik1();
	this.instance_3.setTransform(396.2,458.1,1,1,0,0,0,33.9,4.4);
	this.instance_3.alpha = 0.012;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(13).to({_off:false},0).to({alpha:0.512},22).wait(19));

	// Layer 4 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("EAMqAqWQlOhQkkiHQkgiIiqiYQi0ihgvhKQgvhLgZgbQgYgciOkGQl9k3KvlwIH7IMQFQC/EWBzIgEhXQAAjGBug+QBZgxEPAAQCqgBDpAaQDYAYDdApQB/AXAgAHQA6APAWAVQAWAVAHAtQADAbAABfQAABxgGBQQCLgaB4ggIAGAYQApCeAACVQAACvgXBZQgfB/hgBOQhtBajWArQjmAwl6gBQlAAAlihUg");
	var mask_graphics_1 = new cjs.Graphics().p("EAMqAqWQlOhQkkiHQkgiIiqiYQi0ihgvhKQgvhLgZgbQgYgciOkGQl9k3KvlwIH7IMQFQC/EWBzIgEhXQAAjGBug+QBZgxEPAAQCqgBDpAaQDYAYDdApQB/AXAgAHQA6APAWAVQAWAVAHAtQADAbAABfQAABxgGBQQCLgaB4ggIAGAYQApCeAACVQAACvgXBZQgfB/hgBOQhtBajWArQjmAwl6gBQlAAAlihUg");
	var mask_graphics_2 = new cjs.Graphics().p("EAMqAqWQlOhQkkiHQkgiIiqiYQi0ihgvhKQgvhLgZgbQgYgciOkGQl9k3KvlwIH7IMQFQC/EWBzIgEhXQAAjGBug+QBZgxEPAAQCqgBDpAaQDYAYDdApQB/AXAgAHQA6APAWAVQAWAVAHAtQADAbAABfQAABxgGBQQCLgaB4ggIAGAYQApCeAACVQAACvgXBZQgfB/hgBOQhtBajWArQjmAwl6gBQlAAAlihUg");
	var mask_graphics_3 = new cjs.Graphics().p("EAMqAqWQlOhQkkiHQkgiIiqiYQi0ihgvhKQgvhLgZgbQgYgciOkGQl9k3KvlwIH7IMQFQC/EWBzIgEhXQAAjGBug+QBZgxEPAAQCqgBDpAaQDYAYDdApQB/AXAgAHQA6APAWAVQAWAVAHAtQADAbAABfQAABxgGBQQCLgaB4ggIAGAYQApCeAACVQAACvgXBZQgfB/hgBOQhtBajWArQjmAwl6gBQlAAAlihUg");
	var mask_graphics_4 = new cjs.Graphics().p("EAMqAqWQlOhQkkiHQkgiIiqiYQi0ihgvhKQgvhLgZgbQgYgciOkGQl9k3KvlwIH7IMQFQC/EWBzIgEhXQAAjGBug+QBZgxEPAAQCqgBDpAaQDYAYDdApQB/AXAgAHQA6APAWAVQAWAVAHAtQADAbAABfQAABxgGBQQCLgaB4ggIAGAYQApCeAACVQAACvgXBZQgfB/hgBOQhtBajWArQjmAwl6gBQlAAAlihUg");
	var mask_graphics_5 = new cjs.Graphics().p("EAMqAqWQlOhQkkiHQkgiIiqiYQi0ihgvhKQgvhLgZgbQgYgciOkGQl9k3KvlwIH7IMQFQC/EWBzIgEhXQAAjGBug+QBZgxEPAAQCqgBDpAaQDYAYDdApQB/AXAgAHQA6APAWAVQAWAVAHAtQADAbAABfQAABxgGBQQCLgaB4ggIAGAYQApCeAACVQAACvgXBZQgfB/hgBOQhtBajWArQjmAwl6gBQlAAAlihUg");
	var mask_graphics_6 = new cjs.Graphics().p("EAMqAqWQlOhQkkiHQkgiIiqiYQi0ihgvhKQgvhLgZgbQgYgciOkGQl9k3KvlwIH7IMQFQC/EWBzIgEhXQAAjGBug+QBZgxEPAAQCqgBDpAaQDYAYDdApQB/AXAgAHQA6APAWAVQAWAVAHAtQADAbAABfQAABxgGBQQCLgaB4ggIAGAYQApCeAACVQAACvgXBZQgfB/hgBOQhtBajWArQjmAwl6gBQlAAAlihUg");
	var mask_graphics_7 = new cjs.Graphics().p("EAMqAqWQlOhQkkiHQkgiIiqiYQi0ihgvhKQgvhLgZgbQgYgciOkGQl9k3KvlwIH7IMQFQC/EWBzIgEhXQAAjGBug+QBZgxEPAAQCqgBDpAaQDYAYDdApQB/AXAgAHQA6APAWAVQAWAVAHAtQADAbAABfQAABxgGBQQCLgaB4ggIAGAYQApCeAACVQAACvgXBZQgfB/hgBOQhtBajWArQjmAwl6gBQlAAAlihUg");
	var mask_graphics_8 = new cjs.Graphics().p("EAMqAqWQlOhQkkiHQkgiIiqiYQi0ihgvhKQgvhLgZgbQgYgciOkGQl9k3KvlwIH7IMQFQC/EWBzIgEhXQAAjGBug+QBZgxEPAAQCqgBDpAaQDYAYDdApQB/AXAgAHQA6APAWAVQAWAVAHAtQADAbAABfQAABxgGBQQCLgaB4ggIAGAYQApCeAACVQAACvgXBZQgfB/hgBOQhtBajWArQjmAwl6gBQlAAAlihUg");
	var mask_graphics_9 = new cjs.Graphics().p("EAMqAqWQlOhQkkiHQkgiIiqiYQi0ihgvhKQgvhLgZgbQgYgciOkGQl9k3KvlwIH7IMQFQC/EWBzIgEhXQAAjGBug+QBZgxEPAAQCqgBDpAaQDYAYDdApQB/AXAgAHQA6APAWAVQAWAVAHAtQADAbAABfQAABxgGBQQCLgaB4ggIAGAYQApCeAACVQAACvgXBZQgfB/hgBOQhtBajWArQjmAwl6gBQlAAAlihUg");
	var mask_graphics_10 = new cjs.Graphics().p("EAMqAqWQlOhQkkiHQkgiIiqiYQi0ihgvhKQgvhLgZgbQgYgciOkGQl9k3KvlwIH7IMQFQC/EWBzIgEhXQAAjGBug+QBZgxEPAAQCqgBDpAaQDYAYDdApQB/AXAgAHQA6APAWAVQAWAVAHAtQADAbAABfQAABxgGBQQCLgaB4ggIAGAYQApCeAACVQAACvgXBZQgfB/hgBOQhtBajWArQjmAwl6gBQlAAAlihUg");
	var mask_graphics_11 = new cjs.Graphics().p("EAMqAqWQlOhQkkiHQkgiIiqiYQi0ihgvhKQgvhLgZgbQgYgciOkGQl9k3KvlwIH7IMQFQC/EWBzIgEhXQAAjGBug+QBZgxEPAAQCqgBDpAaQDYAYDdApQB/AXAgAHQA6APAWAVQAWAVAHAtQADAbAABfQAABxgGBQQCLgaB4ggIAGAYQApCeAACVQAACvgXBZQgfB/hgBOQhtBajWArQjmAwl6gBQlAAAlihUg");
	var mask_graphics_12 = new cjs.Graphics().p("EAMqAqWQlOhQkkiHQkgiIiqiYQi0ihgvhKQgvhLgZgbQgYgciOkGQl9k3KvlwIH7IMQFQC/EWBzIgEhXQAAjGBug+QBZgxEPAAQCqgBDpAaQDYAYDdApQB/AXAgAHQA6APAWAVQAWAVAHAtQADAbAABfQAABxgGBQQCLgaB4ggIAGAYQApCeAACVQAACvgXBZQgfB/hgBOQhtBajWArQjmAwl6gBQlAAAlihUg");
	var mask_graphics_13 = new cjs.Graphics().p("EAMqAqWQlOhQkkiHQkgiIiqiYQi0ihgvhKQgvhLgZgbQgYgciOkGQl9k3KvlwIH7IMQFQC/EWBzIgEhXQAAjGBug+QBZgxEPAAQCqgBDpAaQDYAYDdApQB/AXAgAHQA6APAWAVQAWAVAHAtQADAbAABfQAABxgGBQQCLgaB4ggIAGAYQApCeAACVQAACvgXBZQgfB/hgBOQhtBajWArQjmAwl6gBQlAAAlihUg");
	var mask_graphics_14 = new cjs.Graphics().p("EANnAqpQlOhLkniCQkiiDitiWQi2iegwhJQgwhKgagbQgZgbiRkDQmDkyKql6IIDIDQFTC6EYBuIgGhWQgDjHBtg/QBYgzEPgFQCqgCDpAVQDZAVDdAlQB/AVAhAHQA5AOAXAVQAXAUAHAtQAEAbABBfQACBwgFBQQCLgbB3giIAHAXQArCeADCUQACCwgVBZQgeCAhdBQQhsBajVAvQjmA0l6AGIgnAAQkuAAlOhKg");
	var mask_graphics_15 = new cjs.Graphics().p("EAOkAq7QlPhFkph+Qkmh9itiTQi5icgxhIQgyhJgZgaQgagbiVkBQmIkrKkmGIILH7QFWC1EaBpIgIhWQgGjGBshBQBXg1EPgJQCqgFDpASQDaARDdAhQB/ATAhAHQA6ANAXAUQAXAUAIAtQAEAbADBfQAEBwgEBQQCLgeB2gjIAHAXQAuCdAFCUQAFCwgTBZQgcCBhcBRQhrBcjUAyQjlA3l5AMIhPACQkcAAk6hBg");
	var mask_graphics_16 = new cjs.Graphics().p("EAPhArOQlQhAkrh5Qkoh5iviQQi7iYgzhIQgyhIgagaQgagaiaj/QmMkkKdmRIITHyQFZCwEbBkIgIhWQgKjGBrhCQBWg3EPgNQCqgIDpAOQDaAODeAeQB/ARAhAGQA6AMAYAUQAXATAIAtQAFAbAFBfQAFBwgDBQQCLggB2glIAHAWQAwCdAICUQAICwgSBZQgaCBhbBSQhpBfjTA1QjkA7l5ASQg7ADg9AAQkKAAkkg3g");
	var mask_graphics_17 = new cjs.Graphics().p("EAQdAraQlTgxkvhtQkthsi1iJQjBiQg2hGQg1hFgbgZQgbgaikj4QmYkUKMmrIInHbQFgChEfBZIgNhVQgRjGBohHQBUg6EOgYQCpgPDqAEQDaAFDfAUQCAAMAhAFQA6AJAZATQAYATAKAsQAGAbAIBfQAKBvABBRQCJgmB0gqIAIAWQA3CaAOCUQAPCvgOBaQgUCChYBWQhlBjjRA+QjhBEl4AiQhwAKh1AAQjYAAjqgjg");
	var mask_graphics_18 = new cjs.Graphics().p("EARZArkQlUgjk0hgQkxhgi7iBQjHiIg4hDQg4hEgcgYQgcgYiujxQmjkDJ5nGII6HEQFnCTEiBMIgQhUQgZjFBkhLQBSg+ENgjQCogWDqgFQDagFDgALQCAAHAhADQA7AHAZASQAZASAMAsQAHAaANBfQAOBvAEBQQCIgsBygvIAJAWQA9CYAUCTQAXCvgLBaQgPCDhUBZQhhBnjOBHQjeBNl3AxQimAWizAAQiiAAisgSg");
	var mask_graphics_19 = new cjs.Graphics().p("EASWArrQlVgVk4hTQk0hTjCh6QjLh/g7hBQg7hBgdgXQgdgXi4jpQmtjyJmngIJMGsQFtCEElBAIgThUQgijDBhhQQBPhAELgvQCogdDpgPQDagNDgACQCAABAiACQA7AEAZARQAaARAOArQAIAbAQBdQATBvAIBPQCFgxBwgzIAKAVQBECVAZCTQAfCtgHBbQgKCDhQBdQhdBqjKBQQjbBWl0BBQjfAnj3AAQhmAAhrgHg");
	var mask_graphics_20 = new cjs.Graphics().p("EATTAruQlWgGk6hHQk4hGjHhxQjPh3g+g/Qg9g+gegWQgegVjCjiQm3jfJSn5IJdGTQFyB0EnA0IgWhTQgqjCBehTQBMhEEJg5QCmgkDogZQDZgWDggIQCBgEAhABQA7ACAbAQQAaAPAQArQAJAaAUBdQAYBtAKBQQCEg3Bug4IAKAVQBKCSAgCRQAlCsgDBbQgECDhNBhQhYBujHBYQjXBflxBQQkYA9lDAAIhKgBg");
	var mask_graphics_21 = new cjs.Graphics().p("EATgArvQlWgFk7hFQk4hFjHhwQjQh3g+g+Qg+g+gegVQgegWjCjhQm4jdJPn8IJfGRQFyByEoAzIgXhTQgrjBBehUQBMhEEIg7QCmglDpgZQDYgYDggIQCBgFAhABQA7ABAbAQQAaAQAQAqQAJAaAVBdQAYBtALBQQCDg4Bug4IALAVQBKCSAgCQQAmCsgCBbQgECEhMBgQhXBvjHBZQjXBglwBSQkfA/lMAAIg6AAg");
	var mask_graphics_22 = new cjs.Graphics().p("EATtArvQlWgEk7hDQk5hDjHhwQjRh1g+g+Qg+g+gfgVQgegVjDjgQm5jcJNn+IJhGOQFzBwEoAyIgYhTQgsjBBehUQBMhFEIg8QClglDpgbQDYgYDggKQCBgFAhAAQA7ACAbAPQAaAQAQAqQAKAaAVBdQAYBtAMBQQCDg4Btg5IALAVQBLCRAhCRQAnCrgDBcQgDCDhLBhQhXBvjGBZQjXBilwBTQklBDlVAAIgqgBg");
	var mask_graphics_23 = new cjs.Graphics().p("EAT6ArwQlWgDk8hCQk4hCjJhuQjRh0g+g+Qg/g+gegVQgegVjFjfQm6jZJLoCIJjGMQFzBvEoAwIgXhTQgtjBBdhVQBLhEEIg9QCmgnDogbQDZgaDfgKQCBgGAhAAQA7ABAbAQQAbAPAQArQAJAaAWBcQAZBtAMBPQCCg4Btg6IALAVQBMCSAhCQQAoCrgCBcQgCCDhLBhQhXBwjGBaQjVBilwBVQksBGldAAIgbAAg");
	var mask_graphics_24 = new cjs.Graphics().p("EAUHArwQlXgBk7hAQk5hBjJhuQjShzg+g9Qg/g9gegWQgfgVjFjeQm7jXJIoEIJlGIQF0BuEoAvIgYhTQgujBBdhVQBLhFEIg+QClgnDogdQDZgaDfgMQCBgGAhAAQA7ABAbAPQAbAPAQArQAKAaAVBcQAaBtAMBPQCDg5Bsg6IAMAVQBMCRAiCQQAoCsgBBbQgCCDhKBiQhWBvjGBcQjVBjlwBXQkyBIlnAAIgKAAg");
	var mask_graphics_25 = new cjs.Graphics().p("EAKBAqyQk5g/jJhtQjShyg/g9Qg/g9gfgVQgegVjHjeQm8jVJHoGIJmGFQF0BsEpAuIgZhTQgujBBchVQBLhGEHg/QClgoDogdQDZgcDfgMQCBgHAhAAQA7AAAbAQQAbAPAQAqQAKAaAWBcQAaBtANBPQCCg5Btg7IALAVQBNCQAjCRQApCrgBBbQgCCDhKBiQhVBwjFBdQjVBklvBYQk3BLltAAIgHAAQlSAAk5g+g");
	var mask_graphics_26 = new cjs.Graphics().p("EAKOAq1Qk6g+jKhsQjShxg/g9QhAg8gegVQgfgVjHjcQm9jUJEoJIJoGDQF0BqEpAsIgYhSQgwjBBchVQBLhGEHhBQClgoDngfQDZgcDfgOQCBgIAhAAQA7ABAbAPQAbAPAQAqQAKAaAXBcQAbBtANBPQCBg6Btg7IALAVQBOCQAjCQQAqCrgBBbQAACDhKBjQhVBwjFBdQjUBllvBaQk2BMltADIgYAAQlJAAkxg8g");
	var mask_graphics_27 = new cjs.Graphics().p("EAKbAq4Qk6g8jLhrQjThxg/g8QhAg8gfgVQgegVjIjbQm+jSJBoLIJqGAQF1BoEpArIgZhSQgwjABbhXQBLhGEGhCQClgpDoggQDYgdDfgOQCBgJAhAAQA7AAAbAPQAbAPARAqQAKAaAXBcQAbBtANBPQCCg7Bsg7IALAUQBPCQAkCQQAqCrAABbQAACDhJBjQhVBxjEBeQjUBmluBbQk2BOltAEIgoAAQlBAAkpg5g");
	var mask_graphics_28 = new cjs.Graphics().p("EAKoAq7Qk6g7jLhqQjThvhAg9QhAg8gfgUQgegVjKjaQm+jQI/oOIJrF9QF2BnEpAqIgahSQgxjBBchWQBJhHEHhDQCkgqDoggQDYgfDfgPQCAgJAiAAQA7AAAbAOQAbAPARAqQAKAaAYBcQAbBsAOBPQCBg7Bsg8IALAVQBPCPAlCQQArCqABBcQAACDhJBjQhUBxjEBfQjTBnluBdQk1BPltAGIg4AAQk4AAkjg2g");
	var mask_graphics_29 = new cjs.Graphics().p("EALHArDQk7g2jMhmQjWhshAg7QhBg7gfgUQgfgUjNjYQnCjHI2oYIJyFzQF3BgEqAlIgbhSQg1i/BahYQBJhIEFhHQCkgtDnglQDXgiDfgTQCAgLAigBQA7gBAbAOQAbAPASApQALAaAZBcQAdBrAPBPQCAg9Brg+IAMAVQBRCOAnCPQAuCpACBcQADCDhHBkQhSBzjDBiQjRBqltBkQk0BUlsALQg6ACg6AAQkYAAkIgsg");
	var mask_graphics_30 = new cjs.Graphics().p("EALnArKQk8gwjOhjQjZhphAg6QhCg6gfgTQgggUjQjTQnFjAItohIJ4FoQF4BaErAfIgdhRQg3i+BYhaQBHhJEEhLQCjgwDngoQDWgmDfgXQCAgNAhgCQA8gCAbAOQAbAOATApQALAaAaBbQAgBrAQBPQB/hABqg/IAMAUQBUCNApCOQAxCpADBbQAFCDhFBmQhQB0jBBlQjQBulqBqQkzBZlsASQhYAEhXAAQj5AAjsgkg");
	var mask_graphics_31 = new cjs.Graphics().p("EAMHArRQk9grjPhgQjbhkhBg5QhDg5gfgTQgggTjUjQQnJi5IkoqIJ+FdQF6BUErAbIgehRQg7i9BXhcQBGhKEDhQQCigyDmgsQDWgpDegbQCAgPAhgCQA7gEAcAOQAbANATApQAMAaAcBaQAhBrASBOQB+hBBohCIANAVQBWCLAsCNQA0CoAEBbQAHCDhDBnQhOB1i/BpQjOBxlpBwQkxBelsAYQh1AIhzAAQjbAAjRgcg");
	var mask_graphics_32 = new cjs.Graphics().p("EAMnArXQk9gmjRhcQjdhhhBg4QhEg3gggTQgggSjYjNQnLiwIao0IKEFTQF7BNErAWIgfhRQg+i8BWhdQBFhLEBhUQChg1DlgwQDVgtDegeQB/gSAhgCQA8gFAbANQAcANAUApQAMAZAdBaQAjBrATBOQB9hEBohDIAMAUQBZCJAuCNQA3CnAGBbQAJCDhBBoQhNB2i9BsQjMB1lmB2QkwBjlrAeQiSAMiPAAQi9AAi3gVg");
	var mask_graphics_33 = new cjs.Graphics().p("EANIArcQk+ggjThZQjehdhEg2QhDg3gggSQghgSjajIQnPipIRo9IKJFIQF8BHEsAQIgghPQhBi8BTheQBEhMEAhZQCgg3Dkg0QDUgxDegiQB/gTAhgDQA7gGAcANQAcAMAUApQANAZAfBZQAlBqAUBOQB7hGBnhFIANAUQBbCIAwCMQA6CmAHBbQAMCDhABoQhKB4i8BvQjJB4llB8QkuBolqAkQivASiqAAQigAAicgQg");
	var mask_graphics_34 = new cjs.Graphics().p("EANpArhQk+gbjVhVQjfhZhGg2QhDg1ghgRQgggSjejFQnSihIHpFIKPE9QF9BAEsAMIgihPQhEi7BShfQBDhND+hdQCfg7Djg4QDUgzDcgmQB/gWAhgEQA7gGAcAMQAdAMAVAoQAMAZAhBZQAnBpAVBNQB6hIBmhGIANATQBdCHAzCLQA8ClAKBbQANCCg+BqQhIB5i5ByQjIB8ljCCQkrBtlrAqQjKAYjFAAQiEAAiBgLg");
	var mask_graphics_35 = new cjs.Graphics().p("EAOKArlQk+gVjWhSQjhhVhHg0QhGg1gfgQQghgRjhjCQnUiZH9pNIKUExQF+A6EsAHIgjhPQhHi5BQhhQBBhOD9hhQCeg9Dig8QDTg4DcgpQB+gYAhgEQA7gHAcALQAdAMAWAoQANAYAiBZQAoBoAXBNQB5hKBkhIIAOATQBfCFA1CKQA/CkALBbQAQCCg8BrQhHB6i3B1QjGB/lgCIQkqBylpAwQjmAfjfAAQhoAAhngHg");
	var mask_graphics_36 = new cjs.Graphics().p("EAOzArpQk/gQjXhOQjjhShHgzQhHgzghgQQgggQjki+QnXiRHzpWIKZEmQGAAzEsACIglhOQhKi4BPhiQA/hQD7hlQCehADghAQDSg7DcgtQB9gaAhgFQA7gIAdALQAcALAXAnQANAZAkBYQAqBnAYBNQB4hMBjhKIAOATQBhCDA4CKQBCCiAMBbQASCCg6BsQhEB7i2B4QjDCDleCNQkoB4loA2QkDAoj4AAQhNAAhMgEg");
	var mask_graphics_37 = new cjs.Graphics().p("EAPcArsQk/gLjYhKQjkhOhIgyQhJgyghgPQgigQjmi5QnYiKHopfIKeEbQGBAtEsgEIgmhNQhOi3BOhjQA+hRD5hqQCchCDghDQDRg/DagxQB+gcAhgGQA6gJAdALQAdAKAXAnQAOAYAlBXQAsBnAZBMQB3hOBhhLIAPASQBjCCA6CJQBFChAOBbQAVCBg5BtQhCB9i0B7QjBCGlbCUQkmB8loA9QkdAwkTAAQgxAAgygBg");
	var mask_graphics_38 = new cjs.Graphics().p("EAQGAruQlAgFjZhHQjmhKhJgwQhJgxghgPQgigPjpi2QnbiBHepnIKjEPQGBAnEsgJIgnhNQhRi1BMhlQA8hSD4huQCbhFDehHQDQhDDag0QB9gfAhgGQA6gKAdAKQAdAKAYAnQAOAYAnBWQAtBmAbBMQB1hQBhhNIAPASQBlCAA9CIQBHCgAQBaQAWCCg3BtQg/B+iyB/Qi/CJlZCZQkjCClnBDQk4A6ksAAIguAAg");
	var mask_graphics_39 = new cjs.Graphics().p("EAIVAqtQjmhGhKgvQhKgvgigPQgigOjsiyQneh5HUpwIKoEEQGBAgEsgOIgohMQhUi0BKhmQA7hTD2hzQCahHDdhLQDPhGDZg5QB8ggAhgHQA6gLAdAKQAdAJAZAmQAPAYAoBWQAvBlAcBMQB0hTBfhPIAPATQBoB+A/CGQBKCgARBZQAZCBg1BvQg+B/ivCCQi9CMlWCfQkhCHlmBJQlPBFlCABIgCAAQk+AAjbhDg");
	var mask_graphics_40 = new cjs.Graphics().p("EAI/Aq3QjohChLguQhLgugigOQgigNjviuQnghxHJp3IKsD3QGDAaErgUIgphLQhXiyBIhoQA6hUDzh2QCZhLDchOQDNhKDYg8QB8gjAhgHQA6gMAdAJQAdAJAaAmQAPAXApBWQAxBkAeBLQByhUBehRIAPASQBqB9BBCFQBNCeATBZQAbCBgzBwQg8CAisCEQi7CQlTClQkfCMllBPQlOBKlCAHIg0AAQkdAAjKg6g");
	var mask_graphics_41 = new cjs.Graphics().p("EAJoArBQjpg+hLgsQhMgtgigOQgjgNjyipQnhhpG+p/IKwDsQGDASErgYIgrhLQhaixBHhoQA4hVDyh7QCXhNDbhTQDMhNDXg/QB7glAhgIQA5gNAeAJQAdAIAaAlQAQAXArBVQAzBkAeBKQBxhWBchSIAQARQBtB7BDCEQBQCdAUBZQAdCAgxBxQg6CBiqCHQi4CTlRCrQkcCRljBVQlNBQlCAMQgzACgwAAQkAAAi6gyg");
	var mask_graphics_42 = new cjs.Graphics().p("EAKSArLQjqg6hMgsQhMgrgjgNQgjgNj1ilQnjhgGzqHIK1DgQGDAMErgeIgthKQhdivBFhqQA3hWDvh/QCXhPDZhXQDLhQDVhEQB7gnAggIQA6gOAeAIQAdAIAbAlQAQAXAsBUQA1BjAfBJQBwhYBbhUIAQASQBvB5BFCDQBTCbAVBZQAgCAgwBxQg3CCioCKQi1CWlOCxQkaCWliBbQlLBWlCARQhKAEhEAAQjlAAirgqg");
	var mask_graphics_43 = new cjs.Graphics().p("EAK9ArUQjrg2hNgqQhNgqgjgMQgjgMj4ihQnlhYGoqPIK5DUQGDAFEqgiIgthJQhgiuBChrQA2hXDtiDQCVhSDYhaQDKhUDUhHQB6gpAggJQA6gPAdAHQAeAIAbAkQARAXAuBTQA2BiAhBJQBuhaBZhWIARASQBwB3BICCQBVCaAXBYQAiB/gtByQg1CDimCNQizCalLC2QkXCblgBhQlKBclCAWQhgAHhXAAQjLAAicgkg");
	var mask_graphics_44 = new cjs.Graphics().p("EAK9ArUQjrg2hNgqQhNgqgjgMQgjgMj4ihQnlhYGoqPIK5DUQGDAFEqgiIgthJQhgiuBChrQA2hXDtiDQCVhSDYhaQDKhUDUhHQB6gpAggJQA6gPAdAHQAeAIAbAkQARAXAuBTQA2BiAhBJQBuhaBZhWIARASQBwB3BICCQBVCaAXBYQAiB/gtByQg1CDimCNQizCalLC2QkXCblgBhQlKBclCAWQhgAHhXAAQjLAAicgkg");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:256.6,y:279.5}).wait(1).to({graphics:mask_graphics_1,x:256.6,y:279.5}).wait(1).to({graphics:mask_graphics_2,x:256.6,y:279.5}).wait(1).to({graphics:mask_graphics_3,x:256.6,y:279.5}).wait(1).to({graphics:mask_graphics_4,x:256.6,y:279.5}).wait(1).to({graphics:mask_graphics_5,x:256.6,y:279.5}).wait(1).to({graphics:mask_graphics_6,x:256.6,y:279.5}).wait(1).to({graphics:mask_graphics_7,x:256.6,y:279.5}).wait(1).to({graphics:mask_graphics_8,x:256.6,y:279.5}).wait(1).to({graphics:mask_graphics_9,x:256.6,y:279.5}).wait(1).to({graphics:mask_graphics_10,x:256.6,y:279.5}).wait(1).to({graphics:mask_graphics_11,x:256.6,y:279.5}).wait(1).to({graphics:mask_graphics_12,x:256.6,y:279.5}).wait(1).to({graphics:mask_graphics_13,x:256.6,y:279.5}).wait(1).to({graphics:mask_graphics_14,x:261.7,y:280.3}).wait(1).to({graphics:mask_graphics_15,x:267,y:281.2}).wait(1).to({graphics:mask_graphics_16,x:272.2,y:282.1}).wait(1).to({graphics:mask_graphics_17,x:275.8,y:281.3}).wait(1).to({graphics:mask_graphics_18,x:279.5,y:280.7}).wait(1).to({graphics:mask_graphics_19,x:283,y:280.2}).wait(1).to({graphics:mask_graphics_20,x:286.5,y:280}).wait(1).to({graphics:mask_graphics_21,x:287.4,y:280}).wait(1).to({graphics:mask_graphics_22,x:288.4,y:280}).wait(1).to({graphics:mask_graphics_23,x:289.4,y:280}).wait(1).to({graphics:mask_graphics_24,x:290.3,y:280.1}).wait(1).to({graphics:mask_graphics_25,x:291.3,y:280.1}).wait(1).to({graphics:mask_graphics_26,x:292.3,y:280.1}).wait(1).to({graphics:mask_graphics_27,x:293.2,y:280.2}).wait(1).to({graphics:mask_graphics_28,x:294.3,y:280.2}).wait(1).to({graphics:mask_graphics_29,x:296.3,y:280}).wait(1).to({graphics:mask_graphics_30,x:298.2,y:279.8}).wait(1).to({graphics:mask_graphics_31,x:300.2,y:279.7}).wait(1).to({graphics:mask_graphics_32,x:302.1,y:279.7}).wait(1).to({graphics:mask_graphics_33,x:304,y:279.6}).wait(1).to({graphics:mask_graphics_34,x:305.9,y:279.7}).wait(1).to({graphics:mask_graphics_35,x:307.7,y:279.7}).wait(1).to({graphics:mask_graphics_36,x:310.3,y:279.7}).wait(1).to({graphics:mask_graphics_37,x:312.9,y:279.8}).wait(1).to({graphics:mask_graphics_38,x:315.5,y:279.9}).wait(1).to({graphics:mask_graphics_39,x:318,y:280}).wait(1).to({graphics:mask_graphics_40,x:320.6,y:280.2}).wait(1).to({graphics:mask_graphics_41,x:323.1,y:280.3}).wait(1).to({graphics:mask_graphics_42,x:325.6,y:280.6}).wait(1).to({graphics:mask_graphics_43,x:328.1,y:280.9}).wait(1).to({graphics:mask_graphics_44,x:328.1,y:280.9}).wait(10));

	// cracks
	this.instance_4 = new lib.cracks();
	this.instance_4.setTransform(395.3,480.1,1,1,0,0,0,40.6,28.1);

	this.instance_4.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(54));

	// lips
	this.instance_5 = new lib.lips00();
	this.instance_5.setTransform(398.4,483,1,1,0,0,0,61.6,34);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(54));

	// shad
	this.instance_6 = new lib.shad00();
	this.instance_6.setTransform(404,326.8,1,1,0,0,0,123.8,29.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(54));

	// body
	this.instance_7 = new lib.blondie_makeup();
	this.instance_7.setTransform(87.7,260.1,1,1,0,0,0,125.7,260.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(54));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(225.5,-31.7,423.7,631.8);
p.frameBounds = [rect, new cjs.Rectangle(225.5,-31.7,414.3,631.8), new cjs.Rectangle(225.5,-31.7,403.8,631.8), new cjs.Rectangle(225.5,-31.7,392,631.8), new cjs.Rectangle(225.5,-31.7,378.5,631.8), new cjs.Rectangle(225.5,-31.7,363.3,631.8), rect=new cjs.Rectangle(225.5,-31.7,360,631.8), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(225.5,-31.7,378.2,631.8), new cjs.Rectangle(225.5,-31.7,396.6,631.8), new cjs.Rectangle(225.5,-31.7,415.1,631.8)];


(lib.animation_23 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_30 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(30).call(this.frame_30).wait(1));

	// Слой 3
	this.instance = new lib.icolps();
	this.instance.setTransform(137.7,229,1,1,0,0,0,17.8,69.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(30));

	// Layer 3
	this.instance_1 = new lib.lpst1();
	this.instance_1.setTransform(631,712.7,1,1,0,0,0,17.8,44.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({y:402.6},9).wait(11).to({y:652.7},9).to({_off:true},1).wait(1));

	// Layer 2
	this.instance_2 = new lib.lpst2();
	this.instance_2.setTransform(630.9,662.9,1,1,0,0,0,17.8,44.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({y:352.8},9).to({y:318.4},4).to({y:345.8},7).to({y:274.7},9).wait(2));

	// hf
	this.instance_3 = new lib.hfmakeup0();
	this.instance_3.setTransform(426.3,211.8,1,1,0,0,0,261.9,198.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(31));

	// eyes
	this.instance_4 = new lib.eyes_blinks();
	this.instance_4.setTransform(403.9,435.5,1,1,0,0,0,138.4,136.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(31));

	// cracks
	this.instance_5 = new lib.cracks();
	this.instance_5.setTransform(395.3,480.1,1,1,0,0,0,40.6,28.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(31));

	// lips
	this.instance_6 = new lib.lips00();
	this.instance_6.setTransform(398.4,483,1,1,0,0,0,61.6,34);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(31));

	// shad
	this.instance_7 = new lib.shad00();
	this.instance_7.setTransform(404,326.8,1,1,0,0,0,123.8,29.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(31));

	// body
	this.instance_8 = new lib.blondie_makeup();
	this.instance_8.setTransform(87.7,260.1,1,1,0,0,0,125.7,260.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(31));

	// Layer 4
	this.instance_9 = new lib.shelf();
	this.instance_9.setTransform(398.2,424.2,1,1,0,0,0,474.2,184.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).to({y:792.2},11).to({_off:true},1).wait(19));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75.3,-31.7,948,788.9);
p.frameBounds = [rect, new cjs.Rectangle(-75.3,-31.7,948,754.5), new cjs.Rectangle(-75.3,-31.7,948,720), new cjs.Rectangle(-75.3,-31.7,948,740.2), new cjs.Rectangle(-75.3,-31.7,948,773.7), new cjs.Rectangle(-75.3,-31.7,948,807.1), new cjs.Rectangle(-75.3,-31.7,948,840.6), new cjs.Rectangle(-75.3,-31.7,948,874), new cjs.Rectangle(-75.3,-31.7,948,907.5), new cjs.Rectangle(-75.3,-31.7,948,941), new cjs.Rectangle(-75.3,-31.7,948,974.4), new cjs.Rectangle(-75.3,-31.7,948,1007.9), rect=new cjs.Rectangle(225.5,-31.7,423.7,631.8), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(225.5,-31.7,423.7,645.6), new cjs.Rectangle(225.5,-31.7,423.7,673.4), new cjs.Rectangle(225.5,-31.7,423.7,701.2), new cjs.Rectangle(225.5,-31.7,423.7,729), new cjs.Rectangle(225.5,-31.7,423.7,631.8)];


(lib.animation_22 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_20 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(20).call(this.frame_20).wait(1));

	// hf
	this.instance = new lib.hfmakeup0();
	this.instance.setTransform(426.3,211.8,1,1,0,0,0,261.9,198.6);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(21));

	// eyes
	this.instance_1 = new lib.eyes_blinks();
	this.instance_1.setTransform(403.9,435.5,1,1,0,0,0,138.4,136.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(21));

	// Layer 5
	this.instance_2 = new lib.undereye();
	this.instance_2.setTransform(484.8,368.6,1,1,0,0,0,49.1,29.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(8).to({y:644.7},11).to({_off:true},1).wait(1));

	// Layer 4
	this.instance_3 = new lib.undereye();
	this.instance_3.setTransform(318.7,361.6,1,1,0,0,180,49.1,29.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(3).to({y:637.7},11).to({_off:true},1).wait(6));

	// cracks
	this.instance_4 = new lib.cracks();
	this.instance_4.setTransform(395.3,480.1,1,1,0,0,0,40.6,28.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(21));

	// lips
	this.instance_5 = new lib.lips00();
	this.instance_5.setTransform(398.4,483,1,1,0,0,0,61.6,34);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(21));

	// shad
	this.instance_6 = new lib.shad00();
	this.instance_6.setTransform(404,326.8,1,1,0,0,0,123.8,29.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(21));

	// body
	this.instance_7 = new lib.blondie_makeup();
	this.instance_7.setTransform(87.7,260.1,1,1,0,0,0,125.7,260.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(21));

	// bags
	this.instance_8 = new lib.icolps();
	this.instance_8.setTransform(137.7,229,1,1,0,0,0,17.8,69.4);

	this.instance_9 = new lib.shelf();
	this.instance_9.setTransform(398.2,424.2,1,1,0,0,0,474.2,184.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8}]}).wait(21));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75.3,-31.7,948,639.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-75.3,-31.7,948,649), new cjs.Rectangle(-75.3,-31.7,948,674.1), new cjs.Rectangle(-75.3,-31.7,948,699.1), rect=new cjs.Rectangle(-75.3,-31.7,948,639.8), rect, new cjs.Rectangle(-75.3,-31.7,948,656), new cjs.Rectangle(-75.3,-31.7,948,681.1), new cjs.Rectangle(-75.3,-31.7,948,706.2), new cjs.Rectangle(-75.3,-31.7,948,639.8)];


(lib.animation_21 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_68 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(68).call(this.frame_68).wait(1));

	// Layer 11 copy
	this.instance = new lib.arr2();
	this.instance.setTransform(635.5,736.4,1,1,90,0,0,6.3,59.1);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(17).to({_off:false},0).wait(1).to({regX:3,regY:30.8,x:668.5,y:655.4},0).wait(1).to({x:672.9,y:584.5},0).wait(1).to({x:676.8,y:520.4},0).wait(1).to({x:680.4,y:463},0).wait(1).to({x:683.5,y:412.4},0).wait(1).to({x:686.2,y:368.5},0).wait(1).to({x:688.5,y:331.3},0).wait(1).to({x:690.3,y:301},0).wait(1).to({x:691.8,y:277.3},0).wait(1).to({x:692.8,y:260.5},0).wait(1).to({x:693.4,y:250.3},0).wait(1).to({regX:6.3,regY:59.1,x:665.4},0).to({regX:3,y:257},2).wait(1).to({regY:30.8,rotation:165.8,x:672.3,y:284.3},0).wait(1).to({rotation:238.8,x:641.2,y:271.5},0).wait(1).to({rotation:309,x:643.5,y:239.1},0).wait(1).to({rotation:376.5,x:673.5,y:229.9},0).wait(1).to({rotation:441.3,x:693.3,y:252.6},0).wait(1).to({rotation:503.3,x:682.3,y:279.6},0).wait(1).to({rotation:562.5,x:654.6,y:283},0).wait(1).to({rotation:619,x:637.7,y:262.2},0).wait(1).to({rotation:672.7,x:644.7,y:237.7},0).wait(1).to({rotation:723.7,x:667.3,y:228.7},0).wait(1).to({rotation:771.9,x:687.6,y:239.5},0).wait(1).to({rotation:817.3,x:693.4,y:260.6},0).wait(1).to({rotation:860.1,x:683.5,y:278.6},0).wait(1).to({rotation:900,x:665.4,y:285.2},0).wait(1).to({rotation:937.2,x:648.3,y:279.4},0).wait(1).to({rotation:971.6,x:638.6,y:265.8},0).wait(1).to({rotation:1003.3,x:637.9,y:250.4},0).wait(1).to({rotation:1032.2,x:644.5,y:237.9},0).wait(1).to({rotation:1058.4,x:655.1,y:230.6},0).wait(1).to({rotation:1081.8,x:666.3,y:228.7},0).wait(1).to({rotation:1102.5,x:676.2,y:230.8},0).wait(1).to({rotation:1120.4,x:683.8,y:235.4},0).wait(1).to({rotation:1135.6,x:688.7,y:240.9},0).wait(1).to({rotation:1148,x:691.6,y:246.4},0).wait(1).to({rotation:1157.6,x:693,y:250.9},0).wait(1).to({rotation:1164.5,x:693.5,y:254.2},0).wait(1).to({rotation:1168.6,x:693.6,y:256.3},0).wait(1).to({regY:59.1,rotation:1170,x:665.4,y:257},0).wait(1).to({regY:30.8,x:693.7,y:264.3},0).wait(1).to({y:286.5},0).wait(1).to({y:323.5},0).wait(1).to({y:375.3},0).wait(1).to({y:441.9},0).wait(1).to({y:523.3},0).wait(1).to({y:619.4},0).wait(1).to({regX:6.3,regY:59.1,x:665.4,y:730.4},0).to({_off:true},1).wait(1));

	// Layer 11
	this.instance_1 = new lib.arr2();
	this.instance_1.setTransform(635.5,736.4,1,1,90,0,0,6.3,59.1);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(17).to({_off:false},0).wait(1).to({regX:3,regY:30.8,x:668.5,y:655.4},0).wait(1).to({x:672.9,y:584.5},0).wait(1).to({x:676.8,y:520.4},0).wait(1).to({x:680.4,y:463},0).wait(1).to({x:683.5,y:412.4},0).wait(1).to({x:686.2,y:368.5},0).wait(1).to({x:688.5,y:331.3},0).wait(1).to({x:690.3,y:301},0).wait(1).to({x:691.8,y:277.3},0).wait(1).to({x:692.8,y:260.5},0).wait(1).to({x:693.4,y:250.3},0).wait(1).to({regX:6.3,regY:59.1,x:665.4},0).to({regX:3,y:257,alpha:0.441},2).wait(1).to({regY:30.8,rotation:162,x:674.1,y:283.8},0).wait(1).to({rotation:231.6,x:643.2,y:274.4},0).wait(1).to({rotation:298.7,x:640.6,y:243.3},0).wait(1).to({rotation:363.3,x:667.1,y:228.7},0).wait(1).to({rotation:425.4,x:691.1,y:245.2},0).wait(1).to({rotation:485.1,x:688.5,y:273.2},0).wait(1).to({rotation:542.3,x:664.2,y:285.1},0).wait(1).to({rotation:596.9,x:641.7,y:272.3},0).wait(1).to({rotation:649.1,x:638.7,y:247.6},0).wait(1).to({rotation:698.9,x:655.3,y:230.5},0).wait(1).to({rotation:746.1,x:677.9,y:231.5},0).wait(1).to({rotation:790.9,x:692.1,y:247.7},0).wait(1).to({rotation:833.2,x:691.3,y:268},0).wait(1).to({rotation:873,x:678.2,y:282.1},0).wait(1).to({rotation:910.3,x:660.3,y:284.7},0).wait(1).to({rotation:945.2,x:645.3,y:276.8},0).wait(1).to({rotation:977.6,x:637.8,y:262.9},0).wait(1).to({rotation:1007.4,x:638.5,y:248.4},0).wait(1).to({rotation:1034.9,x:645.4,y:236.9},0).wait(1).to({rotation:1059.8,x:655.7,y:230.4},0).wait(1).to({rotation:1082.3,x:666.6,y:228.7},0).wait(1).to({rotation:1102.2,x:676.2,y:230.8},0).wait(1).to({rotation:1119.7,x:683.5,y:235.2},0).wait(1).to({rotation:1134.7,x:688.5,y:240.6},0).wait(1).to({rotation:1147.3,x:691.5,y:246},0).wait(1).to({rotation:1157.3,x:693,y:250.8},0).wait(1).to({rotation:1164.9,x:693.5,y:254.5},0).wait(1).to({regY:59.1,rotation:1170,x:665.4,y:257},0).wait(1).to({regY:30.8,x:693.7,y:264.3,alpha:0.45},0).wait(1).to({y:286.5,alpha:0.476},0).wait(1).to({y:323.5,alpha:0.52},0).wait(1).to({y:375.3,alpha:0.581},0).wait(1).to({y:441.9,alpha:0.66},0).wait(1).to({y:523.3,alpha:0.756},0).wait(1).to({y:619.4,alpha:0.869},0).wait(1).to({regX:6.3,regY:59.1,x:665.4,y:730.4,alpha:1},0).to({_off:true},1).wait(1));

	// Layer 9
	this.instance_2 = new lib.arr1();
	this.instance_2.setTransform(635.6,736.4,1,1,0,0,0,6.3,59.1);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(17).to({_off:false},0).wait(1).to({regX:6.5,regY:29.5,x:640.5,y:629.1},0).wait(1).to({x:644.9,y:558.2},0).wait(1).to({x:648.8,y:494.1},0).wait(1).to({x:652.4,y:436.7},0).wait(1).to({x:655.5,y:386.1},0).wait(1).to({x:658.2,y:342.2},0).wait(1).to({x:660.5,y:305},0).wait(1).to({x:662.3,y:274.7},0).wait(1).to({x:663.8,y:251},0).wait(1).to({x:664.8,y:234.2},0).wait(1).to({x:665.4,y:224},0).wait(1).to({regX:6.3,regY:59.1,x:665.5,y:250.3},0).to({y:260.3},2).to({rotation:22},28).wait(1).to({regX:6.5,regY:29.5,rotation:21.6,x:676.5,y:240.1},0).wait(1).to({rotation:20.6,x:676,y:262},0).wait(1).to({rotation:18.9,x:675.2,y:298.4},0).wait(1).to({rotation:16.5,x:674.1,y:349.5},0).wait(1).to({rotation:13.4,x:672.4,y:415.2},0).wait(1).to({rotation:9.6,x:670.5,y:495.6},0).wait(1).to({rotation:5.2,x:668.3,y:590.8},0).wait(1).to({regX:6.3,regY:59.1,rotation:0,x:665.5,y:730.4},0).to({_off:true},1).wait(1));

	// Capa 1
	this.instance_3 = new lib.clock();
	this.instance_3.setTransform(635.8,720.7,1,1,0,0,0,93.1,97.3);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(17).to({_off:false},0).wait(1).to({regX:92.9,regY:97.1,x:640.4,y:642.9},0).wait(1).to({x:644.7,y:572},0).wait(1).to({x:648.7,y:507.8},0).wait(1).to({x:652.2,y:450.4},0).wait(1).to({x:655.3,y:399.8},0).wait(1).to({x:658,y:355.9},0).wait(1).to({x:660.3,y:318.8},0).wait(1).to({x:662.2,y:288.4},0).wait(1).to({x:663.6,y:264.8},0).wait(1).to({x:664.7,y:247.9},0).wait(1).to({x:665.3,y:237.8},0).wait(1).to({regX:93.1,regY:97.3,x:665.7,y:234.6},0).to({y:244.6},2).wait(29).to({regX:92.9,regY:97.1,x:665.5,y:251.7},0).wait(1).to({y:273.8},0).wait(1).to({y:310.5},0).wait(1).to({y:361.9},0).wait(1).to({y:428.1},0).wait(1).to({y:508.9},0).wait(1).to({y:604.4},0).wait(1).to({regX:93.1,regY:97.3,x:665.7,y:714.8},0).to({_off:true},1).wait(1));

	// Layer 3
	this.instance_4 = new lib.undereye();
	this.instance_4.setTransform(691.1,306.7,1,1,-60,0,0,49,29.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({regX:49.1,rotation:0,x:484.8,y:368.6},10).to({_off:true},1).wait(58));

	// hf
	this.instance_5 = new lib.hfmakeup0();
	this.instance_5.setTransform(426.3,211.8,1,1,0,0,0,261.9,198.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(69));

	// eyes
	this.instance_6 = new lib.eyes_blinks();
	this.instance_6.setTransform(403.9,435.5,1,1,0,0,0,138.4,136.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(69));

	// Layer 5
	this.instance_7 = new lib.undereye();
	this.instance_7.setTransform(484.8,368.6,1,1,0,0,0,49.1,29.3);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(11).to({_off:false},0).to({scaleX:0.85,scaleY:0.85},2).to({scaleX:1,scaleY:1},3).wait(53));

	// Layer 4
	this.instance_8 = new lib.undereye();
	this.instance_8.setTransform(318.7,361.6,1,1,0,0,180,49.1,29.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(69));

	// cracks
	this.instance_9 = new lib.cracks();
	this.instance_9.setTransform(395.3,480.1,1,1,0,0,0,40.6,28.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(69));

	// lips
	this.instance_10 = new lib.lips00();
	this.instance_10.setTransform(398.4,483,1,1,0,0,0,61.6,34);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(69));

	// shad
	this.instance_11 = new lib.shad00();
	this.instance_11.setTransform(404,326.8,1,1,0,0,0,123.8,29.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(69));

	// bags
	this.instance_12 = new lib.eyebag();
	this.instance_12.setTransform(317.4,363.3,1,1,0,0,180,49.4,24);

	this.instance_13 = new lib.eyebag();
	this.instance_13.setTransform(488.1,367.8,1,1,0,0,0,49.4,24);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12}]}).wait(69));

	// body
	this.instance_14 = new lib.blondie_makeup();
	this.instance_14.setTransform(87.7,260.1,1,1,0,0,0,125.7,260.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(69));

	// Layer 2
	this.instance_15 = new lib.icolps();
	this.instance_15.setTransform(137.7,229,1,1,0,0,0,17.8,69.4);

	this.instance_16 = new lib.shelf();
	this.instance_16.setTransform(398.2,424.2,1,1,0,0,0,474.2,184.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_16},{t:this.instance_15}]}).wait(69));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75.3,-31.7,948,639.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-75.3,-31.7,948,849.7), new cjs.Rectangle(-75.3,-31.7,948,772.1), new cjs.Rectangle(-75.3,-31.7,948,701.2), rect=new cjs.Rectangle(-75.3,-31.7,948,639.8), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-75.3,-31.7,948,733.6), new cjs.Rectangle(-75.3,-31.7,948,843.8), new cjs.Rectangle(-75.3,-31.7,948,639.8)];


(lib.animation_20 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_31 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(31).call(this.frame_31).wait(1));

	// Layer 2
	this.instance = new lib.undereye();
	this.instance.setTransform(641.1,288.8,1,1,0,-60,120,49.1,29.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({skewX:0,skewY:180,x:318.7,y:361.6},11).to({_off:true},1).wait(20));

	// hf
	this.instance_1 = new lib.hfmakeup0();
	this.instance_1.setTransform(426.3,211.8,1,1,0,0,0,261.9,198.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(32));

	// eyes
	this.instance_2 = new lib.eyes_blinks();
	this.instance_2.setTransform(403.9,435.5,1,1,0,0,0,138.4,136.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(32));

	// Layer 4
	this.instance_3 = new lib.undereye();
	this.instance_3.setTransform(318.7,361.6,1,1,0,0,180,49.1,29.3);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(12).to({_off:false},0).to({scaleX:0.9,scaleY:0.9},3).to({scaleX:1,scaleY:1},4).wait(13));

	// Layer 3
	this.instance_4 = new lib.undereye();
	this.instance_4.setTransform(691.1,306.7,1,1,-60,0,0,49,29.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(32));

	// cracks
	this.instance_5 = new lib.cracks();
	this.instance_5.setTransform(395.3,480.1,1,1,0,0,0,40.6,28.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(32));

	// lips
	this.instance_6 = new lib.lips00();
	this.instance_6.setTransform(398.4,483,1,1,0,0,0,61.6,34);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(32));

	// shad
	this.instance_7 = new lib.shad00();
	this.instance_7.setTransform(404,326.8,1,1,0,0,0,123.8,29.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(32));

	// bags
	this.instance_8 = new lib.eyebag();
	this.instance_8.setTransform(317.4,363.3,1,1,0,0,180,49.4,24);

	this.instance_9 = new lib.eyebag();
	this.instance_9.setTransform(488.1,367.8,1,1,0,0,0,49.4,24);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8}]}).wait(32));

	// body
	this.instance_10 = new lib.blondie_makeup();
	this.instance_10.setTransform(87.7,260.1,1,1,0,0,0,125.7,260.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(32));

	// Layer 5
	this.instance_11 = new lib.icolps();
	this.instance_11.setTransform(137.7,229,1,1,0,0,0,17.8,69.4);

	this.instance_12 = new lib.shelf();
	this.instance_12.setTransform(398.2,424.2,1,1,0,0,0,474.2,184.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11}]}).wait(32));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75.3,-31.7,948,639.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation_19 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_16 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(16).call(this.frame_16).wait(1));

	// Слой 3
	this.instance = new lib.icound();
	this.instance.setTransform(696.2,466.4,1,1,0,0,0,63.8,66);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(16));

	// hf
	this.instance_1 = new lib.hfmakeup0();
	this.instance_1.setTransform(426.3,211.8,1,1,0,0,0,261.9,198.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(17));

	// eyes
	this.instance_2 = new lib.eyes_blinks();
	this.instance_2.setTransform(403.9,435.5,1,1,0,0,0,138.4,136.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(17));

	// Layer 2
	this.instance_3 = new lib.undereye();
	this.instance_3.setTransform(641.1,656.9,1,1,0,-60,120,49.1,29.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({y:270.8},9).to({y:288.8},2).wait(6));

	// Layer 3
	this.instance_4 = new lib.undereye();
	this.instance_4.setTransform(691.1,674.8,1,1,-60,0,0,49,29.3);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(3).to({_off:false},0).to({y:288.7},9).to({y:306.7},2).wait(3));

	// cracks
	this.instance_5 = new lib.cracks();
	this.instance_5.setTransform(395.3,480.1,1,1,0,0,0,40.6,28.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(17));

	// lips
	this.instance_6 = new lib.lips00();
	this.instance_6.setTransform(398.4,483,1,1,0,0,0,61.6,34);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(17));

	// shad
	this.instance_7 = new lib.shad00();
	this.instance_7.setTransform(404,326.8,1,1,0,0,0,123.8,29.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(17));

	// bags
	this.instance_8 = new lib.eyebag();
	this.instance_8.setTransform(317.4,363.3,1,1,0,0,180,49.4,24);

	this.instance_9 = new lib.eyebag();
	this.instance_9.setTransform(488.1,367.8,1,1,0,0,0,49.4,24);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8}]}).wait(17));

	// body
	this.instance_10 = new lib.blondie_makeup();
	this.instance_10.setTransform(87.7,260.1,1,1,0,0,0,125.7,260.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(17));

	// Layer 4
	this.instance_11 = new lib.icolps();
	this.instance_11.setTransform(137.7,229,1,1,0,0,0,17.8,69.4);

	this.instance_12 = new lib.shelf();
	this.instance_12.setTransform(398.2,424.2,1,1,0,0,0,474.2,184.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11}]}).wait(17));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75.3,-31.7,948,745.8);
p.frameBounds = [rect, new cjs.Rectangle(-75.3,-31.7,948,702.9), new cjs.Rectangle(-75.3,-31.7,948,660), new cjs.Rectangle(-75.3,-31.7,948,763.8), new cjs.Rectangle(-75.3,-31.7,948,720.9), new cjs.Rectangle(-75.3,-31.7,948,678), rect=new cjs.Rectangle(-75.3,-31.7,948,639.8), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation_18 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_56 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(56).call(this.frame_56).wait(1));

	// Layer 3
	this.instance = new lib.pincet();
	this.instance.setTransform(633.6,329.9,1,1,-45,0,0,92,38.6);

	this.instance_1 = new lib.pincet2();
	this.instance_1.setTransform(512.3,227.6,0.998,0.998,0,105.8,-74.2,92,38.5);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regY:38.5,rotation:-30,x:509.5,y:235.8},8).to({rotation:0,skewX:105,skewY:-75,x:506,y:227.3},1).to({_off:true,scaleX:1,scaleY:1,skewX:105.8,skewY:-74.2,x:512.3,y:227.6},2).to({_off:false,skewX:106.6,skewY:-73.4,x:523.6,y:213},2).to({_off:true,scaleX:1,scaleY:1,skewX:107.3,skewY:-72.7,x:524.9,y:228.5},2).to({_off:false,regX:91.9,scaleX:1,scaleY:1,skewX:108.3,skewY:-71.7,x:540.2,y:207.1},2).to({_off:true,scaleX:1,scaleY:1,skewX:109.1,skewY:-70.9,x:537.4,y:229.2},2).to({_off:false,scaleX:1,scaleY:1,skewX:110,skewY:-70,x:555.7,y:207},2).to({_off:true,scaleX:1,scaleY:1,skewX:111.3,skewY:-68.7,x:553.2,y:230},3).to({_off:false,regX:92,scaleX:1,scaleY:1,skewX:112.6,skewY:-67.4,x:570.2,y:201.7},3).to({_off:true,scaleX:1,scaleY:1,skewX:113.3,skewY:-66.7,x:568.8,y:230.9},2).to({_off:false,skewX:114.3,skewY:-65.7,x:592.1,y:201.9},2).to({_off:true,scaleX:1,scaleY:1,skewX:115.1,skewY:-64.9,x:581.4,y:231.8},2).to({_off:false,scaleX:1,scaleY:1,skewX:116.5,skewY:-63.5,x:611.9,y:213.3},3).to({_off:true,regY:38.4,scaleX:1,scaleY:1,skewX:117.1,skewY:-62.9,x:595.7,y:232.7},2).to({_off:false,scaleX:1,scaleY:1,skewX:117.8,skewY:-62.2,x:623.8,y:214.9},2).to({_off:true,regX:91.9,regY:38.5,scaleX:1,scaleY:1,skewX:119.1,skewY:-60.9,x:609.6,y:233.5},2).to({_off:false,regX:92,scaleX:1,scaleY:1,skewX:120,skewY:-60,x:631.2,y:219.8},3).to({regY:38.4,skewX:165,skewY:-15,x:619.3,y:648},10).to({_off:true},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(9).to({_off:false},2).to({_off:true,skewX:106.6,skewY:-73.4,x:523.6,y:213},2).to({_off:false,scaleX:1,scaleY:1,skewX:107.3,skewY:-72.7,x:524.9,y:228.5},2).to({_off:true,regX:91.9,scaleX:1,scaleY:1,skewX:108.3,skewY:-71.7,x:540.2,y:207.1},2).to({_off:false,scaleX:1,scaleY:1,skewX:109.1,skewY:-70.9,x:537.4,y:229.2},2).to({_off:true,scaleX:1,scaleY:1,skewX:110,skewY:-70,x:555.7,y:207},2).to({_off:false,scaleX:1,scaleY:1,skewX:111.3,skewY:-68.7,x:553.2,y:230},3).to({_off:true,regX:92,scaleX:1,scaleY:1,skewX:112.6,skewY:-67.4,x:570.2,y:201.7},3).to({_off:false,scaleX:1,scaleY:1,skewX:113.3,skewY:-66.7,x:568.8,y:230.9},2).to({_off:true,skewX:114.3,skewY:-65.7,x:592.1,y:201.9},2).to({_off:false,scaleX:1,scaleY:1,skewX:115.1,skewY:-64.9,x:581.4,y:231.8},2).to({_off:true,scaleX:1,scaleY:1,skewX:116.5,skewY:-63.5,x:611.9,y:213.3},3).to({_off:false,regY:38.4,scaleX:1,scaleY:1,skewX:117.1,skewY:-62.9,x:595.7,y:232.7},2).to({_off:true,scaleX:1,scaleY:1,skewX:117.8,skewY:-62.2,x:623.8,y:214.9},2).to({_off:false,regX:91.9,regY:38.5,scaleX:1,scaleY:1,skewX:119.1,skewY:-60.9,x:609.6,y:233.5},2).to({_off:true,regX:92,scaleX:1,scaleY:1,skewX:120,skewY:-60,x:631.2,y:219.8},3).wait(12));

	// hf
	this.instance_2 = new lib.hfmakeup0();
	this.instance_2.setTransform(426.3,211.8,1,1,0,0,0,261.9,198.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(57));

	// eyes
	this.instance_3 = new lib.eyes_blinks();
	this.instance_3.setTransform(403.9,435.5,1,1,0,0,0,138.4,136.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(57));

	// Layer 4 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("AYBdBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_1 = new cjs.Graphics().p("AYBdBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_2 = new cjs.Graphics().p("AYBdBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_3 = new cjs.Graphics().p("AYBdBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_4 = new cjs.Graphics().p("AYBdBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_5 = new cjs.Graphics().p("AYBdBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_6 = new cjs.Graphics().p("AYBdBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_7 = new cjs.Graphics().p("AYBdBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_8 = new cjs.Graphics().p("AYBdBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_9 = new cjs.Graphics().p("AYBdBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_10 = new cjs.Graphics().p("AYSdBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_11 = new cjs.Graphics().p("AYidBIAAhXIgPAAIAA6eISoAAIAAb1g");
	var mask_graphics_12 = new cjs.Graphics().p("AYzdBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_13 = new cjs.Graphics().p("AZEdBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_14 = new cjs.Graphics().p("AZVdBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_15 = new cjs.Graphics().p("AZmdBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_16 = new cjs.Graphics().p("AZ3dBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_17 = new cjs.Graphics().p("AaHdBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_18 = new cjs.Graphics().p("AaYdBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_19 = new cjs.Graphics().p("AapdBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_20 = new cjs.Graphics().p("Aa6dBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_21 = new cjs.Graphics().p("AbLdBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_22 = new cjs.Graphics().p("AbbdBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_23 = new cjs.Graphics().p("AbsdBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_24 = new cjs.Graphics().p("Ab9dBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_25 = new cjs.Graphics().p("AcOdBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_26 = new cjs.Graphics().p("AcfdBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_27 = new cjs.Graphics().p("AcvdBIAAhXIgPAAIAA6eISnAAIAAb1g");
	var mask_graphics_28 = new cjs.Graphics().p("AdAdBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_29 = new cjs.Graphics().p("AdRdBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_30 = new cjs.Graphics().p("AdidBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_31 = new cjs.Graphics().p("AdzdBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_32 = new cjs.Graphics().p("AeDdBIAAhXIgPAAIAA6eISoAAIAAb1g");
	var mask_graphics_33 = new cjs.Graphics().p("AeUdBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_34 = new cjs.Graphics().p("AeldBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_35 = new cjs.Graphics().p("Ae2dBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_36 = new cjs.Graphics().p("AfHdBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_37 = new cjs.Graphics().p("AfXdBIAAhXIgPAAIAA6eISoAAIAAb1g");
	var mask_graphics_38 = new cjs.Graphics().p("AfodBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_39 = new cjs.Graphics().p("Af5dBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_40 = new cjs.Graphics().p("EAgKAdBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_41 = new cjs.Graphics().p("EAgbAdBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_42 = new cjs.Graphics().p("EAgrAdBIAAhXIgPAAIAA6eISoAAIAAb1g");
	var mask_graphics_43 = new cjs.Graphics().p("EAg8AdBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_44 = new cjs.Graphics().p("EAhNAdBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_45 = new cjs.Graphics().p("EAheAdBIAAhXIgQAAIAA6eISoAAIAAb1g");
	var mask_graphics_46 = new cjs.Graphics().p("EAheAdBIAAhXIgQAAIAA6eISoAAIAAb1g");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:271.3,y:185.8}).wait(1).to({graphics:mask_graphics_1,x:271.3,y:185.8}).wait(1).to({graphics:mask_graphics_2,x:271.3,y:185.8}).wait(1).to({graphics:mask_graphics_3,x:271.3,y:185.8}).wait(1).to({graphics:mask_graphics_4,x:271.3,y:185.8}).wait(1).to({graphics:mask_graphics_5,x:271.3,y:185.8}).wait(1).to({graphics:mask_graphics_6,x:271.3,y:185.8}).wait(1).to({graphics:mask_graphics_7,x:271.3,y:185.8}).wait(1).to({graphics:mask_graphics_8,x:271.3,y:185.8}).wait(1).to({graphics:mask_graphics_9,x:271.3,y:185.8}).wait(1).to({graphics:mask_graphics_10,x:273,y:185.8}).wait(1).to({graphics:mask_graphics_11,x:274.7,y:185.8}).wait(1).to({graphics:mask_graphics_12,x:276.4,y:185.8}).wait(1).to({graphics:mask_graphics_13,x:278.1,y:185.8}).wait(1).to({graphics:mask_graphics_14,x:279.8,y:185.8}).wait(1).to({graphics:mask_graphics_15,x:281.4,y:185.8}).wait(1).to({graphics:mask_graphics_16,x:283.1,y:185.8}).wait(1).to({graphics:mask_graphics_17,x:284.8,y:185.8}).wait(1).to({graphics:mask_graphics_18,x:286.5,y:185.8}).wait(1).to({graphics:mask_graphics_19,x:288.2,y:185.8}).wait(1).to({graphics:mask_graphics_20,x:289.8,y:185.8}).wait(1).to({graphics:mask_graphics_21,x:291.5,y:185.8}).wait(1).to({graphics:mask_graphics_22,x:293.2,y:185.8}).wait(1).to({graphics:mask_graphics_23,x:294.9,y:185.8}).wait(1).to({graphics:mask_graphics_24,x:296.6,y:185.8}).wait(1).to({graphics:mask_graphics_25,x:298.2,y:185.8}).wait(1).to({graphics:mask_graphics_26,x:299.9,y:185.8}).wait(1).to({graphics:mask_graphics_27,x:301.6,y:185.8}).wait(1).to({graphics:mask_graphics_28,x:303.3,y:185.8}).wait(1).to({graphics:mask_graphics_29,x:305,y:185.8}).wait(1).to({graphics:mask_graphics_30,x:306.6,y:185.8}).wait(1).to({graphics:mask_graphics_31,x:308.3,y:185.8}).wait(1).to({graphics:mask_graphics_32,x:310,y:185.8}).wait(1).to({graphics:mask_graphics_33,x:311.7,y:185.8}).wait(1).to({graphics:mask_graphics_34,x:313.4,y:185.8}).wait(1).to({graphics:mask_graphics_35,x:315,y:185.8}).wait(1).to({graphics:mask_graphics_36,x:316.7,y:185.8}).wait(1).to({graphics:mask_graphics_37,x:318.4,y:185.8}).wait(1).to({graphics:mask_graphics_38,x:320.1,y:185.8}).wait(1).to({graphics:mask_graphics_39,x:321.8,y:185.8}).wait(1).to({graphics:mask_graphics_40,x:323.4,y:185.8}).wait(1).to({graphics:mask_graphics_41,x:325.1,y:185.8}).wait(1).to({graphics:mask_graphics_42,x:326.8,y:185.8}).wait(1).to({graphics:mask_graphics_43,x:328.5,y:185.8}).wait(1).to({graphics:mask_graphics_44,x:330.2,y:185.8}).wait(1).to({graphics:mask_graphics_45,x:331.8,y:185.8}).wait(1).to({graphics:mask_graphics_46,x:331.8,y:185.8}).wait(11));

	// Layer 5
	this.instance_4 = new lib.browscopy();
	this.instance_4.setTransform(405.6,285.5,1,1,0,0,0,135.6,18.1);

	this.instance_4.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(57));

	// cracks
	this.instance_5 = new lib.cracks();
	this.instance_5.setTransform(395.3,480.1,1,1,0,0,0,40.6,28.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(57));

	// lips
	this.instance_6 = new lib.lips00();
	this.instance_6.setTransform(398.4,483,1,1,0,0,0,61.6,34);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(57));

	// shad
	this.instance_7 = new lib.shad00();
	this.instance_7.setTransform(404,326.8,1,1,0,0,0,123.8,29.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(57));

	// bags
	this.instance_8 = new lib.eyebag();
	this.instance_8.setTransform(317.4,363.3,1,1,0,0,180,49.4,24);

	this.instance_9 = new lib.eyebag();
	this.instance_9.setTransform(488.1,367.8,1,1,0,0,0,49.4,24);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8}]}).wait(57));

	// body
	this.instance_10 = new lib.blondie_makeup();
	this.instance_10.setTransform(87.7,260.1,1,1,0,0,0,125.7,260.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(57));

	// Layer 2
	this.instance_11 = new lib.icolps();
	this.instance_11.setTransform(137.7,229,1,1,0,0,0,17.8,69.4);

	this.instance_12 = new lib.icound();
	this.instance_12.setTransform(696.2,466.4,1,1,0,0,0,63.8,66);

	this.instance_13 = new lib.shelf();
	this.instance_13.setTransform(398.2,424.2,1,1,0,0,0,474.2,184.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11}]}).wait(57));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75.3,-31.7,948,639.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-75.3,-31.7,948,665.2), new cjs.Rectangle(-75.3,-31.7,948,702.7), new cjs.Rectangle(-75.3,-31.7,948,739.8), new cjs.Rectangle(-75.3,-31.7,948,639.8)];


(lib.animation_17 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_61 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(61).call(this.frame_61).wait(1));

	// Layer 3
	this.instance = new lib.pincet();
	this.instance.setTransform(633.6,329.9,1,1,-45,0,0,92,38.6);

	this.instance_1 = new lib.pincet2();
	this.instance_1.setTransform(303.6,228.2,0.998,0.998,-105.8,0,0,92,38.5);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regY:38.5,rotation:-105,x:309.9,y:227.9},9).to({_off:true,scaleX:1,scaleY:1,rotation:-105.8,x:303.6,y:228.2},2).to({_off:false,rotation:-106.6,x:292.3,y:213.6},2).to({_off:true,scaleX:1,scaleY:1,rotation:-107.3,x:291,y:229.1},2).to({_off:false,regX:91.9,scaleX:1,scaleY:1,rotation:-108.3,x:275.7,y:207.7},2).to({_off:true,scaleX:1,scaleY:1,rotation:-109.1,x:278.5,y:229.8},2).to({_off:false,scaleX:1,scaleY:1,rotation:-110,x:260.2,y:207.6},2).to({_off:true,scaleX:1,scaleY:1,rotation:-111.3,x:262.7,y:230.6},3).to({_off:false,regX:92,scaleX:1,scaleY:1,rotation:-112.6,x:245.7,y:202.3},3).to({_off:true,scaleX:1,scaleY:1,rotation:-113.3,x:247.1,y:231.5},2).to({_off:false,rotation:-114.3,x:223.8,y:202.5},2).to({_off:true,scaleX:1,scaleY:1,rotation:-115.1,x:234.5,y:232.4},2).to({_off:false,scaleX:1,scaleY:1,rotation:-116.5,x:204,y:213.9},3).to({_off:true,regY:38.4,scaleX:1,scaleY:1,rotation:-117.1,x:220.2,y:233.3},2).to({_off:false,scaleX:1,scaleY:1,rotation:-117.8,x:192.1,y:215.5},2).to({_off:true,regX:91.9,regY:38.5,scaleX:1,scaleY:1,rotation:-119.1,x:206.3,y:234.1},2).to({_off:false,regX:92,scaleX:1,scaleY:1,rotation:-120,x:184.7,y:220.4},3).to({regY:38.6,rotation:-45,x:633.6,y:329.9},16).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(9).to({_off:false},2).to({_off:true,rotation:-106.6,x:292.3,y:213.6},2).to({_off:false,scaleX:1,scaleY:1,rotation:-107.3,x:291,y:229.1},2).to({_off:true,regX:91.9,scaleX:1,scaleY:1,rotation:-108.3,x:275.7,y:207.7},2).to({_off:false,scaleX:1,scaleY:1,rotation:-109.1,x:278.5,y:229.8},2).to({_off:true,scaleX:1,scaleY:1,rotation:-110,x:260.2,y:207.6},2).to({_off:false,scaleX:1,scaleY:1,rotation:-111.3,x:262.7,y:230.6},3).to({_off:true,regX:92,scaleX:1,scaleY:1,rotation:-112.6,x:245.7,y:202.3},3).to({_off:false,scaleX:1,scaleY:1,rotation:-113.3,x:247.1,y:231.5},2).to({_off:true,rotation:-114.3,x:223.8,y:202.5},2).to({_off:false,scaleX:1,scaleY:1,rotation:-115.1,x:234.5,y:232.4},2).to({_off:true,scaleX:1,scaleY:1,rotation:-116.5,x:204,y:213.9},3).to({_off:false,regY:38.4,scaleX:1,scaleY:1,rotation:-117.1,x:220.2,y:233.3},2).to({_off:true,scaleX:1,scaleY:1,rotation:-117.8,x:192.1,y:215.5},2).to({_off:false,regX:91.9,regY:38.5,scaleX:1,scaleY:1,rotation:-119.1,x:206.3,y:234.1},2).to({_off:true,regX:92,scaleX:1,scaleY:1,rotation:-120,x:184.7,y:220.4},3).wait(17));

	// hf
	this.instance_2 = new lib.hfmakeup0();
	this.instance_2.setTransform(426.3,211.8,1,1,0,0,0,261.9,198.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(62));

	// eyes
	this.instance_3 = new lib.eyes_blinks();
	this.instance_3.setTransform(403.9,435.5,1,1,0,0,0,138.4,136.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(62));

	// Layer 2 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("AKkfmIAAhYIgQAAIAA6dISvAAIAAb1g");
	var mask_graphics_1 = new cjs.Graphics().p("AKkfmIAAhYIgQAAIAA6dISvAAIAAb1g");
	var mask_graphics_2 = new cjs.Graphics().p("AKkfmIAAhYIgQAAIAA6dISvAAIAAb1g");
	var mask_graphics_3 = new cjs.Graphics().p("AKkfmIAAhYIgQAAIAA6dISvAAIAAb1g");
	var mask_graphics_4 = new cjs.Graphics().p("AKkfmIAAhYIgQAAIAA6dISvAAIAAb1g");
	var mask_graphics_5 = new cjs.Graphics().p("AKkfmIAAhYIgQAAIAA6dISvAAIAAb1g");
	var mask_graphics_6 = new cjs.Graphics().p("AKkfmIAAhYIgQAAIAA6dISvAAIAAb1g");
	var mask_graphics_7 = new cjs.Graphics().p("AKkfmIAAhYIgQAAIAA6dISvAAIAAb1g");
	var mask_graphics_8 = new cjs.Graphics().p("AKkfmIAAhYIgQAAIAA6dISvAAIAAb1g");
	var mask_graphics_9 = new cjs.Graphics().p("AKkfmIAAhYIgQAAIAA6dISvAAIAAb1g");
	var mask_graphics_10 = new cjs.Graphics().p("AKUfmIAAhYIgQAAIAA6dISwAAIAAb1g");
	var mask_graphics_11 = new cjs.Graphics().p("AKEfmIAAhYIgQAAIAA6dISyAAIAAb1g");
	var mask_graphics_12 = new cjs.Graphics().p("AJ0fmIAAhYIgQAAIAA6dISzAAIAAb1g");
	var mask_graphics_13 = new cjs.Graphics().p("AJkfmIAAhYIgQAAIAA6dIS0AAIAAb1g");
	var mask_graphics_14 = new cjs.Graphics().p("AJUfmIAAhYIgQAAIAA6dIS2AAIAAb1g");
	var mask_graphics_15 = new cjs.Graphics().p("AJEfmIAAhYIgQAAIAA6dIS3AAIAAb1g");
	var mask_graphics_16 = new cjs.Graphics().p("AI0fmIAAhYIgQAAIAA6dIS5AAIAAb1g");
	var mask_graphics_17 = new cjs.Graphics().p("AIkfmIAAhYIgQAAIAA6dIS6AAIAAb1g");
	var mask_graphics_18 = new cjs.Graphics().p("AIUfmIAAhYIgQAAIAA6dIS8AAIAAb1g");
	var mask_graphics_19 = new cjs.Graphics().p("AIEfmIAAhYIgQAAIAA6dIS9AAIAAb1g");
	var mask_graphics_20 = new cjs.Graphics().p("AH0fmIAAhYIgQAAIAA6dIS+AAIAAb1g");
	var mask_graphics_21 = new cjs.Graphics().p("AHkfmIAAhYIgQAAIAA6dITAAAIAAb1g");
	var mask_graphics_22 = new cjs.Graphics().p("AHUfmIAAhYIgQAAIAA6dITBAAIAAb1g");
	var mask_graphics_23 = new cjs.Graphics().p("AHEfmIAAhYIgQAAIAA6dITDAAIAAb1g");
	var mask_graphics_24 = new cjs.Graphics().p("AG0fmIAAhYIgQAAIAA6dITEAAIAAb1g");
	var mask_graphics_25 = new cjs.Graphics().p("AGkfmIAAhYIgQAAIAA6dITGAAIAAb1g");
	var mask_graphics_26 = new cjs.Graphics().p("AGUfmIAAhYIgQAAIAA6dITHAAIAAb1g");
	var mask_graphics_27 = new cjs.Graphics().p("AGEfmIAAhYIgQAAIAA6dITIAAIAAb1g");
	var mask_graphics_28 = new cjs.Graphics().p("AF0fmIAAhYIgQAAIAA6dITKAAIAAb1g");
	var mask_graphics_29 = new cjs.Graphics().p("AFkfmIAAhYIgQAAIAA6dITLAAIAAb1g");
	var mask_graphics_30 = new cjs.Graphics().p("AFUfmIAAhYIgQAAIAA6dITNAAIAAb1g");
	var mask_graphics_31 = new cjs.Graphics().p("AFEfmIAAhYIgQAAIAA6dITOAAIAAb1g");
	var mask_graphics_32 = new cjs.Graphics().p("AE0fmIAAhYIgQAAIAA6dITQAAIAAb1g");
	var mask_graphics_33 = new cjs.Graphics().p("AEkfmIAAhYIgQAAIAA6dITRAAIAAb1g");
	var mask_graphics_34 = new cjs.Graphics().p("AEUfmIAAhYIgQAAIAA6dITSAAIAAb1g");
	var mask_graphics_35 = new cjs.Graphics().p("AEEfmIAAhYIgQAAIAA6dITUAAIAAb1g");
	var mask_graphics_36 = new cjs.Graphics().p("AD0fmIAAhYIgQAAIAA6dITVAAIAAb1g");
	var mask_graphics_37 = new cjs.Graphics().p("ADkfmIAAhYIgQAAIAA6dITXAAIAAb1g");
	var mask_graphics_38 = new cjs.Graphics().p("ADUfmIAAhYIgQAAIAA6dITYAAIAAb1g");
	var mask_graphics_39 = new cjs.Graphics().p("ADEfmIAAhYIgQAAIAA6dITaAAIAAb1g");
	var mask_graphics_40 = new cjs.Graphics().p("AC0fmIAAhYIgQAAIAA6dITbAAIAAb1g");
	var mask_graphics_41 = new cjs.Graphics().p("ACkfmIAAhYIgQAAIAA6dITcAAIAAb1g");
	var mask_graphics_42 = new cjs.Graphics().p("ACUfmIAAhYIgQAAIAA6dITeAAIAAb1g");
	var mask_graphics_43 = new cjs.Graphics().p("ACEfmIAAhYIgQAAIAA6dITfAAIAAb1g");
	var mask_graphics_44 = new cjs.Graphics().p("AB0fmIAAhYIgQAAIAA6dIThAAIAAb1g");
	var mask_graphics_45 = new cjs.Graphics().p("ABkfmIAAhYIgQAAIAA6dITiAAIAAb1g");
	var mask_graphics_46 = new cjs.Graphics().p("ABkfmIAAhYIgQAAIAA6dITiAAIAAb1g");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:185.9,y:202.3}).wait(1).to({graphics:mask_graphics_1,x:185.9,y:202.3}).wait(1).to({graphics:mask_graphics_2,x:185.9,y:202.3}).wait(1).to({graphics:mask_graphics_3,x:185.9,y:202.3}).wait(1).to({graphics:mask_graphics_4,x:185.9,y:202.3}).wait(1).to({graphics:mask_graphics_5,x:185.9,y:202.3}).wait(1).to({graphics:mask_graphics_6,x:185.9,y:202.3}).wait(1).to({graphics:mask_graphics_7,x:185.9,y:202.3}).wait(1).to({graphics:mask_graphics_8,x:185.9,y:202.3}).wait(1).to({graphics:mask_graphics_9,x:185.9,y:202.3}).wait(1).to({graphics:mask_graphics_10,x:184.5,y:202.3}).wait(1).to({graphics:mask_graphics_11,x:183,y:202.3}).wait(1).to({graphics:mask_graphics_12,x:181.5,y:202.3}).wait(1).to({graphics:mask_graphics_13,x:180.1,y:202.3}).wait(1).to({graphics:mask_graphics_14,x:178.6,y:202.3}).wait(1).to({graphics:mask_graphics_15,x:177.2,y:202.3}).wait(1).to({graphics:mask_graphics_16,x:175.7,y:202.3}).wait(1).to({graphics:mask_graphics_17,x:174.3,y:202.3}).wait(1).to({graphics:mask_graphics_18,x:172.8,y:202.3}).wait(1).to({graphics:mask_graphics_19,x:171.3,y:202.3}).wait(1).to({graphics:mask_graphics_20,x:169.9,y:202.3}).wait(1).to({graphics:mask_graphics_21,x:168.4,y:202.3}).wait(1).to({graphics:mask_graphics_22,x:167,y:202.3}).wait(1).to({graphics:mask_graphics_23,x:165.5,y:202.3}).wait(1).to({graphics:mask_graphics_24,x:164.1,y:202.3}).wait(1).to({graphics:mask_graphics_25,x:162.6,y:202.3}).wait(1).to({graphics:mask_graphics_26,x:161.2,y:202.3}).wait(1).to({graphics:mask_graphics_27,x:159.7,y:202.3}).wait(1).to({graphics:mask_graphics_28,x:158.2,y:202.3}).wait(1).to({graphics:mask_graphics_29,x:156.8,y:202.3}).wait(1).to({graphics:mask_graphics_30,x:155.3,y:202.3}).wait(1).to({graphics:mask_graphics_31,x:153.9,y:202.3}).wait(1).to({graphics:mask_graphics_32,x:152.4,y:202.3}).wait(1).to({graphics:mask_graphics_33,x:151,y:202.3}).wait(1).to({graphics:mask_graphics_34,x:149.5,y:202.3}).wait(1).to({graphics:mask_graphics_35,x:148,y:202.3}).wait(1).to({graphics:mask_graphics_36,x:146.6,y:202.3}).wait(1).to({graphics:mask_graphics_37,x:145.1,y:202.3}).wait(1).to({graphics:mask_graphics_38,x:143.7,y:202.3}).wait(1).to({graphics:mask_graphics_39,x:142.2,y:202.3}).wait(1).to({graphics:mask_graphics_40,x:140.8,y:202.3}).wait(1).to({graphics:mask_graphics_41,x:139.3,y:202.3}).wait(1).to({graphics:mask_graphics_42,x:137.8,y:202.3}).wait(1).to({graphics:mask_graphics_43,x:136.4,y:202.3}).wait(1).to({graphics:mask_graphics_44,x:134.9,y:202.3}).wait(1).to({graphics:mask_graphics_45,x:133.5,y:202.3}).wait(1).to({graphics:mask_graphics_46,x:133.5,y:202.3}).wait(16));

	// Layer 6
	this.instance_4 = new lib.brows();
	this.instance_4.setTransform(405.6,285.5,1,1,0,0,0,135.6,18.1);

	this.instance_4.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(62));

	// Layer 5
	this.instance_5 = new lib.browscopy();
	this.instance_5.setTransform(405.6,285.5,1,1,0,0,0,135.6,18.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(62));

	// cracks
	this.instance_6 = new lib.cracks();
	this.instance_6.setTransform(395.3,480.1,1,1,0,0,0,40.6,28.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(62));

	// lips
	this.instance_7 = new lib.lips00();
	this.instance_7.setTransform(398.4,483,1,1,0,0,0,61.6,34);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(62));

	// shad
	this.instance_8 = new lib.shad00();
	this.instance_8.setTransform(404,326.8,1,1,0,0,0,123.8,29.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(62));

	// bags
	this.instance_9 = new lib.eyebag();
	this.instance_9.setTransform(317.4,363.3,1,1,0,0,180,49.4,24);

	this.instance_10 = new lib.eyebag();
	this.instance_10.setTransform(488.1,367.8,1,1,0,0,0,49.4,24);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9}]}).wait(62));

	// body
	this.instance_11 = new lib.blondie_makeup();
	this.instance_11.setTransform(87.7,260.1,1,1,0,0,0,125.7,260.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(62));

	// Layer 4
	this.instance_12 = new lib.icolps();
	this.instance_12.setTransform(137.7,229,1,1,0,0,0,17.8,69.4);

	this.instance_13 = new lib.icound();
	this.instance_13.setTransform(696.2,466.4,1,1,0,0,0,63.8,66);

	this.instance_14 = new lib.shelf();
	this.instance_14.setTransform(398.2,424.2,1,1,0,0,0,474.2,184.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12}]}).wait(62));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75.3,-31.7,948,639.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation_16 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_11 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(11).call(this.frame_11).wait(1));

	// Слой 4
	this.instance = new lib.icound();
	this.instance.setTransform(696.2,466.4,1,1,0,0,0,63.8,66);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(12));

	// Слой 3
	this.instance_1 = new lib.pincet();
	this.instance_1.setTransform(649.5,397.4,1,1,-60,0,0,91.9,38.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({_off:true},1).wait(11));

	// Layer 3
	this.instance_2 = new lib.pincet();
	this.instance_2.setTransform(633.6,663.9,1,1,0,0,0,92,38.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({rotation:-45,y:329.9},11).wait(1));

	// hf
	this.instance_3 = new lib.hfmakeup0();
	this.instance_3.setTransform(426.3,211.8,1,1,0,0,0,261.9,198.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(12));

	// eyes
	this.instance_4 = new lib.eyes_blinks();
	this.instance_4.setTransform(403.9,435.5,1,1,0,0,0,138.4,136.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(12));

	// Layer 6
	this.instance_5 = new lib.brows();
	this.instance_5.setTransform(405.6,285.5,1,1,0,0,0,135.6,18.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(12));

	// cracks
	this.instance_6 = new lib.cracks();
	this.instance_6.setTransform(395.3,480.1,1,1,0,0,0,40.6,28.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(12));

	// lips
	this.instance_7 = new lib.lips00();
	this.instance_7.setTransform(398.4,483,1,1,0,0,0,61.6,34);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(12));

	// shad
	this.instance_8 = new lib.shad00();
	this.instance_8.setTransform(404,326.8,1,1,0,0,0,123.8,29.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(12));

	// bags
	this.instance_9 = new lib.eyebag();
	this.instance_9.setTransform(317.4,363.3,1,1,0,0,180,49.4,24);

	this.instance_10 = new lib.eyebag();
	this.instance_10.setTransform(488.1,367.8,1,1,0,0,0,49.4,24);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9}]}).wait(12));

	// body
	this.instance_11 = new lib.blondie_makeup();
	this.instance_11.setTransform(87.7,260.1,1,1,0,0,0,125.7,260.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(12));

	// Layer 2
	this.instance_12 = new lib.icolps();
	this.instance_12.setTransform(137.7,229,1,1,0,0,0,17.8,69.4);

	this.instance_13 = new lib.shelf();
	this.instance_13.setTransform(398.2,424.2,1,1,0,0,0,474.2,184.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12}]}).wait(12));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75.3,-31.7,948,737.1);
p.frameBounds = [rect, new cjs.Rectangle(-75.3,-31.7,948,712.8), new cjs.Rectangle(-75.3,-31.7,948,688.3), new cjs.Rectangle(-75.3,-31.7,948,663.7), rect=new cjs.Rectangle(-75.3,-31.7,948,639.8), rect, rect, rect, rect, rect, rect, rect];


(lib.animation_15 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_41 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(41).call(this.frame_41).wait(1));

	// Layer 2
	this.instance = new lib.pen();
	this.instance.setTransform(667.1,300.7,1,1,0,0,0,12.5,157.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:60,x:493.7,y:359.4},12).to({x:504.7,y:356.5},19).to({rotation:90,x:592.9,y:620.7},9).to({_off:true},1).wait(1));

	// hf
	this.instance_1 = new lib.hfmakeup0();
	this.instance_1.setTransform(426.3,211.8,1,1,0,0,0,261.9,198.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(42));

	// eyes
	this.instance_2 = new lib.eyes_blinks();
	this.instance_2.setTransform(403.9,435.5,1,1,0,0,0,138.4,136.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(42));

	// Layer 6
	this.instance_3 = new lib.brows();
	this.instance_3.setTransform(405.6,285.5,1,1,0,0,0,135.6,18.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(42));

	// cracks
	this.instance_4 = new lib.cracks();
	this.instance_4.setTransform(395.3,480.1,1,1,0,0,0,40.6,28.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(42));

	// lips
	this.instance_5 = new lib.lips00();
	this.instance_5.setTransform(398.4,483,1,1,0,0,0,61.6,34);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(42));

	// shad
	this.instance_6 = new lib.shad00();
	this.instance_6.setTransform(404,326.8,1,1,0,0,0,123.8,29.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(42));

	// Layer 4
	this.instance_7 = new lib.dot();
	this.instance_7.setTransform(394.7,419.2,1.183,1.183,0,0,0,5.4,5.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(12).to({x:398.7,y:417.7,alpha:0.012},19).to({_off:true},1).wait(10));

	// bags
	this.instance_8 = new lib.eyebag();
	this.instance_8.setTransform(317.4,363.3,1,1,0,0,180,49.4,24);

	this.instance_9 = new lib.eyebag();
	this.instance_9.setTransform(488.1,367.8,1,1,0,0,0,49.4,24);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8}]}).wait(42));

	// body
	this.instance_10 = new lib.blondie_makeup();
	this.instance_10.setTransform(87.7,260.1,1,1,0,0,0,125.7,260.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(42));

	// Layer 3
	this.instance_11 = new lib.icolps();
	this.instance_11.setTransform(137.7,229,1,1,0,0,0,17.8,69.4);

	this.instance_12 = new lib.icound();
	this.instance_12.setTransform(696.2,466.4,1,1,0,0,0,63.8,66);

	this.instance_13 = new lib.pincet();
	this.instance_13.setTransform(649.5,397.4,1,1,-60,0,0,91.9,38.6);

	this.instance_14 = new lib.shelf();
	this.instance_14.setTransform(398.2,424.2,1,1,0,0,0,474.2,184.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11}]}).wait(42));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75.3,-31.7,948,639.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-75.3,-31.7,948,639.9), new cjs.Rectangle(-75.3,-31.7,948,661.7), new cjs.Rectangle(-75.3,-31.7,948,639.8)];


(lib.animation_14 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_38 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(38).call(this.frame_38).wait(1));

	// Layer 2
	this.instance = new lib.pen();
	this.instance.setTransform(667.1,300.7,1,1,0,0,0,12.5,157.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:60,x:477.7,y:470.4},12).to({x:483.7,y:467.4},19).to({rotation:0,x:667.1,y:300.7},7).wait(1));

	// hf
	this.instance_1 = new lib.hfmakeup0();
	this.instance_1.setTransform(426.3,211.8,1,1,0,0,0,261.9,198.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(39));

	// eyes
	this.instance_2 = new lib.eyes_blinks();
	this.instance_2.setTransform(403.9,435.5,1,1,0,0,0,138.4,136.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(39));

	// Layer 6
	this.instance_3 = new lib.brows();
	this.instance_3.setTransform(405.6,285.5,1,1,0,0,0,135.6,18.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(39));

	// cracks
	this.instance_4 = new lib.cracks();
	this.instance_4.setTransform(395.3,480.1,1,1,0,0,0,40.6,28.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(39));

	// lips
	this.instance_5 = new lib.lips00();
	this.instance_5.setTransform(398.4,483,1,1,0,0,0,61.6,34);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(39));

	// shad
	this.instance_6 = new lib.shad00();
	this.instance_6.setTransform(404,326.8,1,1,0,0,0,123.8,29.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(39));

	// Layer 3
	this.instance_7 = new lib.dot();
	this.instance_7.setTransform(373.2,529.9,1.183,1.183,0,0,0,5.4,5.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(12).to({x:379.2,y:526.9,alpha:0.012},19).wait(8));

	// Layer 4
	this.instance_8 = new lib.dot();
	this.instance_8.setTransform(394.7,419.2,1.183,1.183,0,0,0,5.4,5.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(39));

	// bags
	this.instance_9 = new lib.eyebag();
	this.instance_9.setTransform(317.4,363.3,1,1,0,0,180,49.4,24);

	this.instance_10 = new lib.eyebag();
	this.instance_10.setTransform(488.1,367.8,1,1,0,0,0,49.4,24);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9}]}).wait(39));

	// body
	this.instance_11 = new lib.blondie_makeup();
	this.instance_11.setTransform(87.7,260.1,1,1,0,0,0,125.7,260.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(39));

	// Layer 5
	this.instance_12 = new lib.icolps();
	this.instance_12.setTransform(137.7,229,1,1,0,0,0,17.8,69.4);

	this.instance_13 = new lib.icound();
	this.instance_13.setTransform(696.2,466.4,1,1,0,0,0,63.8,66);

	this.instance_14 = new lib.pincet();
	this.instance_14.setTransform(649.5,397.4,1,1,-60,0,0,91.9,38.6);

	this.instance_15 = new lib.shelf();
	this.instance_15.setTransform(398.2,424.2,1,1,0,0,0,474.2,184.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12}]}).wait(39));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75.3,-31.7,948,639.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation_13 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_38 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(38).call(this.frame_38).wait(1));

	// Layer 2
	this.instance = new lib.pen();
	this.instance.setTransform(667.1,300.7,1,1,0,0,0,12.5,157.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:60,x:620,y:329.7},12).to({x:625,y:326.7},19).to({rotation:0,x:667.1,y:300.7},7).wait(1));

	// hf
	this.instance_1 = new lib.hfmakeup0();
	this.instance_1.setTransform(426.3,211.8,1,1,0,0,0,261.9,198.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(39));

	// eyes
	this.instance_2 = new lib.eyes_blinks();
	this.instance_2.setTransform(403.9,435.5,1,1,0,0,0,138.4,136.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(39));

	// Layer 6
	this.instance_3 = new lib.brows();
	this.instance_3.setTransform(405.6,285.5,1,1,0,0,0,135.6,18.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(39));

	// cracks
	this.instance_4 = new lib.cracks();
	this.instance_4.setTransform(395.3,480.1,1,1,0,0,0,40.6,28.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(39));

	// lips
	this.instance_5 = new lib.lips00();
	this.instance_5.setTransform(398.4,483,1,1,0,0,0,61.6,34);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(39));

	// shad
	this.instance_6 = new lib.shad00();
	this.instance_6.setTransform(404,326.8,1,1,0,0,0,123.8,29.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(39));

	// Layer 5
	this.instance_7 = new lib.dot();
	this.instance_7.setTransform(515.7,388.9,1.183,1.183,0,0,0,5.4,5.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(12).to({x:519.2,y:385.5,alpha:0.012},19).wait(8));

	// Layer 4
	this.instance_8 = new lib.dot();
	this.instance_8.setTransform(394.7,419.2,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_9 = new lib.dot();
	this.instance_9.setTransform(373.2,529.9,1.183,1.183,0,0,0,5.4,5.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_9},{t:this.instance_8}]}).wait(39));

	// bags
	this.instance_10 = new lib.eyebag();
	this.instance_10.setTransform(317.4,363.3,1,1,0,0,180,49.4,24);

	this.instance_11 = new lib.eyebag();
	this.instance_11.setTransform(488.1,367.8,1,1,0,0,0,49.4,24);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10}]}).wait(39));

	// body
	this.instance_12 = new lib.blondie_makeup();
	this.instance_12.setTransform(87.7,260.1,1,1,0,0,0,125.7,260.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(39));

	// Layer 3
	this.instance_13 = new lib.icolps();
	this.instance_13.setTransform(137.7,229,1,1,0,0,0,17.8,69.4);

	this.instance_14 = new lib.icound();
	this.instance_14.setTransform(696.2,466.4,1,1,0,0,0,63.8,66);

	this.instance_15 = new lib.pincet();
	this.instance_15.setTransform(649.5,397.4,1,1,-60,0,0,91.9,38.6);

	this.instance_16 = new lib.shelf();
	this.instance_16.setTransform(398.2,424.2,1,1,0,0,0,474.2,184.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_16},{t:this.instance_15},{t:this.instance_14},{t:this.instance_13}]}).wait(39));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75.3,-31.7,948,639.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation_12 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_38 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(38).call(this.frame_38).wait(1));

	// Layer 2
	this.instance = new lib.pen();
	this.instance.setTransform(667.1,300.7,1,1,0,0,0,12.5,157.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:60,x:434.1,y:146.8},12).to({x:441.7,y:141.9},19).to({rotation:0,x:667.1,y:300.7},7).wait(1));

	// hf
	this.instance_1 = new lib.hfmakeup0();
	this.instance_1.setTransform(426.3,211.8,1,1,0,0,0,261.9,198.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(39));

	// eyes
	this.instance_2 = new lib.eyes_blinks();
	this.instance_2.setTransform(403.9,435.5,1,1,0,0,0,138.4,136.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(39));

	// Layer 6
	this.instance_3 = new lib.brows();
	this.instance_3.setTransform(405.6,285.5,1,1,0,0,0,135.6,18.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(39));

	// cracks
	this.instance_4 = new lib.cracks();
	this.instance_4.setTransform(395.3,480.1,1,1,0,0,0,40.6,28.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(39));

	// lips
	this.instance_5 = new lib.lips00();
	this.instance_5.setTransform(398.4,483,1,1,0,0,0,61.6,34);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(39));

	// shad
	this.instance_6 = new lib.shad00();
	this.instance_6.setTransform(404,326.8,1,1,0,0,0,123.8,29.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(39));

	// Layer 3
	this.instance_7 = new lib.dot();
	this.instance_7.setTransform(330.4,206.8,1.183,1.183,0,0,0,5.4,5.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(12).to({x:336.4,y:203.3,alpha:0.012},19).wait(8));

	// Layer 4
	this.instance_8 = new lib.dot();
	this.instance_8.setTransform(394.7,419.2,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_9 = new lib.dot();
	this.instance_9.setTransform(373.2,529.9,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_10 = new lib.dot();
	this.instance_10.setTransform(515.7,388.9,1.183,1.183,0,0,0,5.4,5.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_10},{t:this.instance_9},{t:this.instance_8}]}).wait(39));

	// bags
	this.instance_11 = new lib.eyebag();
	this.instance_11.setTransform(317.4,363.3,1,1,0,0,180,49.4,24);

	this.instance_12 = new lib.eyebag();
	this.instance_12.setTransform(488.1,367.8,1,1,0,0,0,49.4,24);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11}]}).wait(39));

	// body
	this.instance_13 = new lib.blondie_makeup();
	this.instance_13.setTransform(87.7,260.1,1,1,0,0,0,125.7,260.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(39));

	// Layer 5
	this.instance_14 = new lib.icolps();
	this.instance_14.setTransform(137.7,229,1,1,0,0,0,17.8,69.4);

	this.instance_15 = new lib.icound();
	this.instance_15.setTransform(696.2,466.4,1,1,0,0,0,63.8,66);

	this.instance_16 = new lib.pincet();
	this.instance_16.setTransform(649.5,397.4,1,1,-60,0,0,91.9,38.6);

	this.instance_17 = new lib.shelf();
	this.instance_17.setTransform(398.2,424.2,1,1,0,0,0,474.2,184.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14}]}).wait(39));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75.3,-31.7,948,639.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation_11 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_38 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(38).call(this.frame_38).wait(1));

	// Layer 2
	this.instance = new lib.pen();
	this.instance.setTransform(667.1,300.7,1,1,0,0,0,12.5,157.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:60,x:544.1,y:218.8},12).to({x:553.7,y:213.9},19).to({rotation:0,x:667.1,y:300.7},7).wait(1));

	// hf
	this.instance_1 = new lib.hfmakeup0();
	this.instance_1.setTransform(426.3,211.8,1,1,0,0,0,261.9,198.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(39));

	// eyes
	this.instance_2 = new lib.eyes_blinks();
	this.instance_2.setTransform(403.9,435.5,1,1,0,0,0,138.4,136.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(39));

	// Layer 6
	this.instance_3 = new lib.brows();
	this.instance_3.setTransform(405.6,285.5,1,1,0,0,0,135.6,18.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(39));

	// cracks
	this.instance_4 = new lib.cracks();
	this.instance_4.setTransform(395.3,480.1,1,1,0,0,0,40.6,28.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(39));

	// lips
	this.instance_5 = new lib.lips00();
	this.instance_5.setTransform(398.4,483,1,1,0,0,0,61.6,34);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(39));

	// shad
	this.instance_6 = new lib.shad00();
	this.instance_6.setTransform(404,326.8,1,1,0,0,0,123.8,29.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(39));

	// Layer 10
	this.instance_7 = new lib.dot();
	this.instance_7.setTransform(441.7,279.8,1.648,1.648,0,0,0,5.4,5.4);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(12).to({x:447.6,y:276.3,alpha:0.012},19).to({_off:true},1).wait(7));

	// Layer 4
	this.instance_8 = new lib.dot();
	this.instance_8.setTransform(394.7,419.2,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_9 = new lib.dot();
	this.instance_9.setTransform(330.4,206.8,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_10 = new lib.dot();
	this.instance_10.setTransform(373.2,529.9,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_11 = new lib.dot();
	this.instance_11.setTransform(515.7,388.9,1.183,1.183,0,0,0,5.4,5.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8}]}).wait(39));

	// bags
	this.instance_12 = new lib.eyebag();
	this.instance_12.setTransform(317.4,363.3,1,1,0,0,180,49.4,24);

	this.instance_13 = new lib.eyebag();
	this.instance_13.setTransform(488.1,367.8,1,1,0,0,0,49.4,24);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12}]}).wait(39));

	// body
	this.instance_14 = new lib.blondie_makeup();
	this.instance_14.setTransform(87.7,260.1,1,1,0,0,0,125.7,260.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(39));

	// Layer 3
	this.instance_15 = new lib.icolps();
	this.instance_15.setTransform(137.7,229,1,1,0,0,0,17.8,69.4);

	this.instance_16 = new lib.icound();
	this.instance_16.setTransform(696.2,466.4,1,1,0,0,0,63.8,66);

	this.instance_17 = new lib.pincet();
	this.instance_17.setTransform(649.5,397.4,1,1,-60,0,0,91.9,38.6);

	this.instance_18 = new lib.shelf();
	this.instance_18.setTransform(398.2,424.2,1,1,0,0,0,474.2,184.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15}]}).wait(39));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75.3,-31.7,948,639.8);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation_10 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_12 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(12).call(this.frame_12).wait(1));

	// Слой 4
	this.instance = new lib.icound();
	this.instance.setTransform(696.2,466.4,1,1,0,0,0,63.8,66);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(12));

	// Слой 3
	this.instance_1 = new lib.pen();
	this.instance_1.setTransform(693.1,394.6,0.866,0.866,0,0,0,12.5,157.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({_off:true},1).wait(12));

	// Layer 2
	this.instance_2 = new lib.pen();
	this.instance_2.setTransform(653.1,638.7,1,1,90,0,0,12.5,157.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).to({rotation:0,x:667.1,y:288.7},9).to({y:300.7},3).wait(1));

	// hf
	this.instance_3 = new lib.hfmakeup0();
	this.instance_3.setTransform(426.3,211.8,1,1,0,0,0,261.9,198.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(13));

	// eyes
	this.instance_4 = new lib.eyes_blinks();
	this.instance_4.setTransform(403.9,435.5,1,1,0,0,0,138.4,136.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(13));

	// Layer 6
	this.instance_5 = new lib.brows();
	this.instance_5.setTransform(405.6,285.5,1,1,0,0,0,135.6,18.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(13));

	// cracks
	this.instance_6 = new lib.cracks();
	this.instance_6.setTransform(395.3,480.1,1,1,0,0,0,40.6,28.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(13));

	// lips
	this.instance_7 = new lib.lips00();
	this.instance_7.setTransform(398.4,483,1,1,0,0,0,61.6,34);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(13));

	// shad
	this.instance_8 = new lib.shad00();
	this.instance_8.setTransform(404,326.8,1,1,0,0,0,123.8,29.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(13));

	// Layer 4
	this.instance_9 = new lib.dot();
	this.instance_9.setTransform(394.7,419.2,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_10 = new lib.dot();
	this.instance_10.setTransform(330.4,206.8,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_11 = new lib.dot();
	this.instance_11.setTransform(373.2,529.9,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_12 = new lib.dot();
	this.instance_12.setTransform(515.7,388.9,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_13 = new lib.dot();
	this.instance_13.setTransform(441.7,279.8,1.648,1.648,0,0,0,5.4,5.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(13));

	// bags
	this.instance_14 = new lib.eyebag();
	this.instance_14.setTransform(317.4,363.3,1,1,0,0,180,49.4,24);

	this.instance_15 = new lib.eyebag();
	this.instance_15.setTransform(488.1,367.8,1,1,0,0,0,49.4,24);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_15},{t:this.instance_14}]}).wait(13));

	// body
	this.instance_16 = new lib.blondie_makeup();
	this.instance_16.setTransform(87.7,260.1,1,1,0,0,0,125.7,260.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(13));

	// Layer 3
	this.instance_17 = new lib.icolps();
	this.instance_17.setTransform(137.7,229,1,1,0,0,0,17.8,69.4);

	this.instance_18 = new lib.pincet();
	this.instance_18.setTransform(649.5,397.4,1,1,-60,0,0,91.9,38.6);

	this.instance_19 = new lib.shelf();
	this.instance_19.setTransform(398.2,424.2,1,1,0,0,0,474.2,184.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_19},{t:this.instance_18},{t:this.instance_17}]}).wait(13));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75.3,-31.7,948,679.7);
p.frameBounds = [rect, new cjs.Rectangle(-75.3,-31.7,948,663.8), new cjs.Rectangle(-75.3,-31.7,948,646.9), rect=new cjs.Rectangle(-75.3,-31.7,948,639.8), rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation_9 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_76 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(76).call(this.frame_76).wait(1));

	// Layer 3
	this.instance = new lib.towel();
	this.instance.setTransform(715.6,414.4,1,1,0,0,0,193.5,242);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({regY:242.1,rotation:-15,x:573.6,y:383.3},8).to({regX:193.6,regY:242,scaleX:0.94,scaleY:0.94,rotation:-13,x:525.6,y:394.2},3).to({regX:193.5,scaleX:1,scaleY:1,rotation:-10.5,x:461.6,y:408.8},4).to({regY:242.1,scaleX:0.96,scaleY:0.96,rotation:-8.5,x:407.2,y:430.8},3).to({regX:193.6,regY:242,scaleX:1,scaleY:1,rotation:-6,x:349.6,y:434.5},4).to({regY:241.8,scaleX:0.79,scaleY:0.79,rotation:-3.5,x:378,y:467.8},4).to({regY:241.9,scaleX:1,scaleY:1,rotation:-0.5,x:413.6,y:509.9},5).to({scaleX:0.87,scaleY:0.87,rotation:1.8,x:442.2,y:543.5},4).to({regY:242,scaleX:1,scaleY:1,rotation:4.8,x:478,y:585.5},5).to({regX:193.5,scaleX:0.93,scaleY:0.93,rotation:6.6,x:423.6,y:600.7},3).to({regX:193.6,scaleX:1,scaleY:1,rotation:9.3,x:387.7,y:584.9},4).to({regX:193.5,scaleX:0.87,scaleY:0.87,rotation:11.1,x:349,y:584.7},3).to({scaleX:1,scaleY:1,rotation:13.8,x:297.4,y:584.5},4).to({regX:193.6,scaleX:0.89,scaleY:0.89,rotation:16,x:306.7,y:620.3},4).to({regX:193.5,scaleX:1,scaleY:1,rotation:17.8,x:313.5,y:647.1},3).to({regY:242.1,scaleX:0.94,scaleY:0.94,rotation:20.1,x:322.7,y:682.8},4).to({regY:242,scaleX:1,scaleY:1,rotation:22,x:329.5,y:709.6},3).to({rotation:0,x:653.5,y:858.5},7).to({_off:true},1).wait(1));

	// drops4
	this.instance_1 = new lib.drops4();
	this.instance_1.setTransform(411.5,497.3,1,1,0,0,0,81,41.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(61).to({alpha:0.012},7).to({_off:true},1).wait(8));

	// drops3
	this.instance_2 = new lib.drops3();
	this.instance_2.setTransform(454.9,402.6,1,1,0,0,0,65,39.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(36).to({alpha:0.012},8).to({_off:true},1).wait(32));

	// drops2
	this.instance_3 = new lib.drops2();
	this.instance_3.setTransform(325.9,415.8,1,1,0,0,0,41,53.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(50).to({alpha:0.012},10).to({_off:true},1).wait(16));

	// drops1
	this.instance_4 = new lib.drops1();
	this.instance_4.setTransform(400,240.4,1,1,0,0,0,96.2,47);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(8).to({alpha:0.012},10).to({_off:true},1).wait(58));

	// hf
	this.instance_5 = new lib.hfmakeup0();
	this.instance_5.setTransform(426.3,211.8,1,1,0,0,0,261.9,198.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(77));

	// eyes
	this.instance_6 = new lib.eyes_blinks();
	this.instance_6.setTransform(403.9,435.5,1,1,0,0,0,138.4,136.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(77));

	// Layer 6
	this.instance_7 = new lib.brows();
	this.instance_7.setTransform(405.6,285.5,1,1,0,0,0,135.6,18.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(77));

	// cracks
	this.instance_8 = new lib.cracks();
	this.instance_8.setTransform(395.3,480.1,1,1,0,0,0,40.6,28.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(77));

	// lips
	this.instance_9 = new lib.lips00();
	this.instance_9.setTransform(398.4,483,1,1,0,0,0,61.6,34);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(77));

	// shad
	this.instance_10 = new lib.shad00();
	this.instance_10.setTransform(404,326.8,1,1,0,0,0,123.8,29.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(77));

	// Layer 4
	this.instance_11 = new lib.dot();
	this.instance_11.setTransform(394.7,419.2,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_12 = new lib.dot();
	this.instance_12.setTransform(330.4,206.8,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_13 = new lib.dot();
	this.instance_13.setTransform(373.2,529.9,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_14 = new lib.dot();
	this.instance_14.setTransform(515.7,388.9,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_15 = new lib.dot();
	this.instance_15.setTransform(441.7,279.8,1.648,1.648,0,0,0,5.4,5.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_15},{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11}]}).wait(77));

	// bags
	this.instance_16 = new lib.eyebag();
	this.instance_16.setTransform(317.4,363.3,1,1,0,0,180,49.4,24);

	this.instance_17 = new lib.eyebag();
	this.instance_17.setTransform(488.1,367.8,1,1,0,0,0,49.4,24);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_17},{t:this.instance_16}]}).wait(77));

	// body
	this.instance_18 = new lib.blondie_makeup();
	this.instance_18.setTransform(87.7,260.1,1,1,0,0,0,125.7,260.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(77));

	// Layer 2
	this.instance_19 = new lib.icolps();
	this.instance_19.setTransform(137.7,229,1,1,0,0,0,17.8,69.4);

	this.instance_20 = new lib.icound();
	this.instance_20.setTransform(696.2,466.4,1,1,0,0,0,63.8,66);

	this.instance_21 = new lib.pincet();
	this.instance_21.setTransform(649.5,397.4,1,1,-60,0,0,91.9,38.6);

	this.instance_22 = new lib.pen();
	this.instance_22.setTransform(693.1,394.6,0.866,0.866,0,0,0,12.5,157.8);

	this.instance_23 = new lib.shelf();
	this.instance_23.setTransform(398.2,424.2,1,1,0,0,0,474.2,184.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19}]}).wait(77));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-75.3,-31.7,984.4,688.2);
p.frameBounds = [rect, new cjs.Rectangle(-75.3,-31.7,974,690.1), new cjs.Rectangle(-75.3,-31.7,963.4,691.8), new cjs.Rectangle(-75.3,-31.7,953.5,693.9), new cjs.Rectangle(-75.3,-31.7,948,695.1), new cjs.Rectangle(-75.3,-31.7,948,696.6), new cjs.Rectangle(-75.3,-31.7,948,697.3), new cjs.Rectangle(-75.3,-31.7,948,698.1), new cjs.Rectangle(-75.3,-31.7,948,698.8), new cjs.Rectangle(-75.3,-31.7,948,694.8), new cjs.Rectangle(-75.3,-31.7,948,691.1), new cjs.Rectangle(-75.3,-31.7,948,688.2), new cjs.Rectangle(-75.3,-31.7,948,694.2), new cjs.Rectangle(-75.3,-31.7,948,700.9), new cjs.Rectangle(-75.3,-31.7,948,707), new cjs.Rectangle(-75.3,-31.7,948,713.6), new cjs.Rectangle(-75.3,-31.7,948,715.1), new cjs.Rectangle(-75.3,-31.7,948,716.9), new cjs.Rectangle(-75.3,-31.7,948,719.2), new cjs.Rectangle(-75.3,-31.7,948,720.9), new cjs.Rectangle(-75.3,-31.7,948,723.1), new cjs.Rectangle(-75.3,-31.7,948,724.7), new cjs.Rectangle(-75.3,-31.7,948,727), new cjs.Rectangle(-75.3,-31.7,948,719.4), new cjs.Rectangle(-75.3,-31.7,948,712.5), new cjs.Rectangle(-75.3,-31.7,948,705.4), new cjs.Rectangle(-75.3,-31.7,948,698.9), new cjs.Rectangle(-75.3,-31.7,948,716.2), new cjs.Rectangle(-75.3,-31.7,948,733.9), new cjs.Rectangle(-75.3,-31.7,948,750.9), new cjs.Rectangle(-75.3,-31.7,948,768.2), new cjs.Rectangle(-75.3,-31.7,948,785.5), new cjs.Rectangle(-75.3,-31.7,948,784.1), new cjs.Rectangle(-75.3,-31.7,948,786.1), new cjs.Rectangle(-75.3,-31.7,948,788), new cjs.Rectangle(-75.3,-31.7,948,790.3), new cjs.Rectangle(-75.3,-31.7,948,806.7), new cjs.Rectangle(-75.3,-31.7,948,823.3), new cjs.Rectangle(-75.3,-31.7,948,840.3), new cjs.Rectangle(-75.3,-31.7,948,857), new cjs.Rectangle(-75.3,-31.7,948,874.4), new cjs.Rectangle(-75.3,-31.7,948,874.8), new cjs.Rectangle(-75.3,-31.7,948,875.2), new cjs.Rectangle(-75.3,-31.7,948,876.1), new cjs.Rectangle(-75.3,-31.7,948,878), new cjs.Rectangle(-75.3,-31.7,948,880.8), new cjs.Rectangle(-75.3,-31.7,948,883.5), new cjs.Rectangle(-75.3,-31.7,948,886.3), new cjs.Rectangle(-75.3,-31.7,948,876), new cjs.Rectangle(-75.3,-31.7,948,865.7), new cjs.Rectangle(-75.3,-31.7,948,855.8), new cjs.Rectangle(-75.3,-31.7,948,865.5), new cjs.Rectangle(-75.3,-31.7,948,875.9), new cjs.Rectangle(-75.3,-31.7,948,886.4), new cjs.Rectangle(-75.3,-31.7,948,897.2), new cjs.Rectangle(-75.3,-31.7,948,899.6), new cjs.Rectangle(-75.3,-31.7,948,902.3), new cjs.Rectangle(-75.3,-31.7,948,904.8), new cjs.Rectangle(-75.3,-31.7,948,907.8), new cjs.Rectangle(-75.3,-31.7,948,927.4), new cjs.Rectangle(-75.3,-31.7,948,947.4), new cjs.Rectangle(-75.3,-31.7,948,968), new cjs.Rectangle(-75.3,-31.7,948,973.1), new cjs.Rectangle(-75.3,-31.7,948,978.3), new cjs.Rectangle(-75.3,-31.7,948,983.7), new cjs.Rectangle(-75.3,-31.7,948,989.4), new cjs.Rectangle(-75.3,-31.7,948,1005.2), new cjs.Rectangle(-75.3,-31.7,948,1021.5), new cjs.Rectangle(-75.3,-31.7,948,1038.2), new cjs.Rectangle(-75.3,-31.7,948,1053.8), new cjs.Rectangle(-75.3,-31.7,948,1068.7), new cjs.Rectangle(-75.3,-31.7,948,1083.2), new cjs.Rectangle(-75.3,-31.7,948,1096.4), new cjs.Rectangle(-75.3,-31.7,948,1109.3), new cjs.Rectangle(-75.3,-31.7,948,1120.9), new cjs.Rectangle(-75.3,-31.7,948,1132.3), new cjs.Rectangle(-75.3,-31.7,948,639.8)];


(lib.animation_8 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_11 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(11).call(this.frame_11).wait(1));

	// Слой 3
	this.instance = new lib.towel();
	this.instance.setTransform(31,454.4,0.744,0.744,0,0,0,193.5,242);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(11));

	// Layer 3
	this.instance_1 = new lib.towel();
	this.instance_1.setTransform(629.5,904.9,1,1,0,0,0,193.5,242);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({x:715.6,y:398.4},9).to({y:414.4},2).wait(1));

	// drops4
	this.instance_2 = new lib.drops4();
	this.instance_2.setTransform(411.5,497.3,1,1,0,0,0,81,41.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(12));

	// drops3
	this.instance_3 = new lib.drops3();
	this.instance_3.setTransform(454.9,402.6,1,1,0,0,0,65,39.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(12));

	// drops2
	this.instance_4 = new lib.drops2();
	this.instance_4.setTransform(325.9,415.8,1,1,0,0,0,41,53.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(12));

	// drops1
	this.instance_5 = new lib.drops1();
	this.instance_5.setTransform(400,240.4,1,1,0,0,0,96.2,47);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(12));

	// Layer 8
	this.instance_6 = new lib.creme3();
	this.instance_6.setTransform(405.1,536.4,1,1,0,0,0,56,20.8);
	this.instance_6.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(12));

	// Layer 2
	this.instance_7 = new lib.creme2();
	this.instance_7.setTransform(399.6,421.1,1,1.141,0,0,0,127.6,56.9);
	this.instance_7.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(12));

	// Layer 7
	this.instance_8 = new lib.forh();
	this.instance_8.setTransform(404.4,246.8,1,1.101,0,0,0,123.8,59.3);
	this.instance_8.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(12));

	// hf
	this.instance_9 = new lib.hfmakeup0();
	this.instance_9.setTransform(426.3,211.8,1,1,0,0,0,261.9,198.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(12));

	// eyes
	this.instance_10 = new lib.eyes_blinks();
	this.instance_10.setTransform(403.9,435.5,1,1,0,0,0,138.4,136.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(12));

	// Layer 6
	this.instance_11 = new lib.brows();
	this.instance_11.setTransform(405.6,285.5,1,1,0,0,0,135.6,18.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(12));

	// cracks
	this.instance_12 = new lib.cracks();
	this.instance_12.setTransform(395.3,480.1,1,1,0,0,0,40.6,28.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(12));

	// lips
	this.instance_13 = new lib.lips00();
	this.instance_13.setTransform(398.4,483,1,1,0,0,0,61.6,34);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(12));

	// shad
	this.instance_14 = new lib.shad00();
	this.instance_14.setTransform(404,326.8,1,1,0,0,0,123.8,29.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(12));

	// Layer 4
	this.instance_15 = new lib.dot();
	this.instance_15.setTransform(394.7,419.2,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_16 = new lib.dot();
	this.instance_16.setTransform(330.4,206.8,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_17 = new lib.dot();
	this.instance_17.setTransform(373.2,529.9,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_18 = new lib.dot();
	this.instance_18.setTransform(515.7,388.9,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_19 = new lib.dot();
	this.instance_19.setTransform(441.7,279.8,1.648,1.648,0,0,0,5.4,5.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15}]}).wait(12));

	// bags
	this.instance_20 = new lib.eyebag();
	this.instance_20.setTransform(317.4,363.3,1,1,0,0,180,49.4,24);

	this.instance_21 = new lib.eyebag();
	this.instance_21.setTransform(488.1,367.8,1,1,0,0,0,49.4,24);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_21},{t:this.instance_20}]}).wait(12));

	// body
	this.instance_22 = new lib.blondie_makeup();
	this.instance_22.setTransform(87.7,260.1,1,1,0,0,0,125.7,260.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_22).wait(12));

	// Layer 5
	this.instance_23 = new lib.icolps();
	this.instance_23.setTransform(137.7,229,1,1,0,0,0,17.8,69.4);

	this.instance_24 = new lib.icound();
	this.instance_24.setTransform(696.2,466.4,1,1,0,0,0,63.8,66);

	this.instance_25 = new lib.pincet();
	this.instance_25.setTransform(649.5,397.4,1,1,-60,0,0,91.9,38.6);

	this.instance_26 = new lib.pen();
	this.instance_26.setTransform(693.1,394.6,0.866,0.866,0,0,0,12.5,157.8);

	this.instance_27 = new lib.shelf();
	this.instance_27.setTransform(398.2,424.2,1,1,0,0,0,474.2,184.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23}]}).wait(12));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-112.9,-31.7,985.6,1178.6);
p.frameBounds = [rect, new cjs.Rectangle(-75.3,-31.7,948,1122.4), new cjs.Rectangle(-75.3,-31.7,948,1066.1), new cjs.Rectangle(-75.3,-31.7,948,1009.8), new cjs.Rectangle(-75.3,-31.7,948,953.5), new cjs.Rectangle(-75.3,-31.7,948,897.3), new cjs.Rectangle(-75.3,-31.7,955.7,841), new cjs.Rectangle(-75.3,-31.7,965.3,784.7), new cjs.Rectangle(-75.3,-31.7,974.8,728.4), new cjs.Rectangle(-75.3,-31.7,984.4,672.2), new cjs.Rectangle(-75.3,-31.7,984.4,680.2), new cjs.Rectangle(-75.3,-31.7,984.4,688.2)];


(lib.animation_7 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_67 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(67).call(this.frame_67).wait(1));

	// Layer 2
	this.instance = new lib.spray();
	this.instance.setTransform(304.9,185.1,0.244,0.289,0,10.9,-169.1,160,159.1);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(11).to({_off:false},0).to({scaleX:1,scaleY:1,x:424.7,y:218.1},2).to({regX:160.1,skewY:-168.4,x:424.6,y:223,alpha:0.012},2).to({_off:true},1).wait(7).to({_off:false,regX:160,regY:159.2,scaleX:0.24,scaleY:0.29,skewX:-6.3,skewY:-186.3,x:290.6,y:271.7,alpha:1},0).to({regY:159.1,scaleX:1,scaleY:1,skewX:-6.3,x:412.7,y:270.1},2).to({regX:160.1,regY:159,skewY:-185.6,x:412.6,y:261,alpha:0.012},2).to({_off:true},1).wait(8).to({_off:false,regX:159.5,regY:158.9,scaleX:0.24,scaleY:0.29,skewX:-20.5,skewY:-200.5,x:277,y:371.4,alpha:1},0).to({regX:160.1,regY:159.2,scaleX:1,scaleY:1,x:392.7,y:341.2},2).to({regX:160.2,regY:159.1,skewY:-199.8,x:392.6,y:331.2,alpha:0.012},2).to({_off:true},1).wait(8).to({_off:false,regY:159.2,scaleX:0.24,scaleY:0.29,skewX:-19.1,skewY:-199.1,x:302,y:462.7,alpha:1},0).to({regX:160,regY:159.1,scaleX:1,scaleY:1,x:418.7,y:425.3},2).to({regX:160.1,regY:159,skewY:-198.4,x:418.6,alpha:0.012},2).to({_off:true},1).wait(14));

	// drops4
	this.instance_1 = new lib.drops4();
	this.instance_1.setTransform(411.5,491.5,1,1,0,0,0,81,41.6);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(48).to({_off:false},0).to({y:497.3,alpha:1},9).wait(11));

	// drops3
	this.instance_2 = new lib.drops3();
	this.instance_2.setTransform(454.9,395.6,1,1,0,0,0,65,39.1);
	this.instance_2.alpha = 0.012;
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(35).to({_off:false},0).to({y:402.6,alpha:1},9).wait(24));

	// drops2
	this.instance_3 = new lib.drops2();
	this.instance_3.setTransform(325.9,404.2,1,1,0,0,0,41,53.9);
	this.instance_3.alpha = 0.012;
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(22).to({_off:false},0).to({y:415.8,alpha:1},8).wait(38));

	// drops1
	this.instance_4 = new lib.drops1();
	this.instance_4.setTransform(400,234.4,1,1,0,0,0,96.2,47);
	this.instance_4.alpha = 0.012;
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(11).to({_off:false},0).to({y:240.4,alpha:1},15).wait(42));

	// Layer 4
	this.instance_5 = new lib.thermal_waterani();
	this.instance_5.setTransform(143.3,319.3,1,1,0,0,0,41,150);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).to({rotation:15,x:211.4,y:299.3},11).to({rotation:-15,x:263.5,y:529.7},29).to({x:284.5,y:611.8},8).wait(7).to({y:851.8},11).to({_off:true},1).wait(1));

	// Layer 8
	this.instance_6 = new lib.creme3();
	this.instance_6.setTransform(405.1,529.4,1,1,0,0,0,56,20.8);
	this.instance_6.alpha = 0.461;

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(11).to({y:536.4,alpha:0.012},55).wait(2));

	// Layer 2
	this.instance_7 = new lib.creme2();
	this.instance_7.setTransform(399.6,414.1,1,1.141,0,0,0,127.6,56.9);
	this.instance_7.alpha = 0.461;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(11).to({y:421.1,alpha:0.012},55).wait(2));

	// Layer 7
	this.instance_8 = new lib.forh();
	this.instance_8.setTransform(404.4,239.8,1,1.101,0,0,0,123.8,59.3);
	this.instance_8.alpha = 0.461;

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(11).to({y:246.8,alpha:0.012},55).wait(2));

	// hf
	this.instance_9 = new lib.hfmakeup0();
	this.instance_9.setTransform(426.3,211.8,1,1,0,0,0,261.9,198.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(68));

	// eyes
	this.instance_10 = new lib.eyes_blinks();
	this.instance_10.setTransform(403.9,435.5,1,1,0,0,0,138.4,136.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(68));

	// Layer 6
	this.instance_11 = new lib.brows();
	this.instance_11.setTransform(405.6,285.5,1,1,0,0,0,135.6,18.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(68));

	// cracks
	this.instance_12 = new lib.cracks();
	this.instance_12.setTransform(395.3,480.1,1,1,0,0,0,40.6,28.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(68));

	// lips
	this.instance_13 = new lib.lips00();
	this.instance_13.setTransform(398.4,483,1,1,0,0,0,61.6,34);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(68));

	// shad
	this.instance_14 = new lib.shad00();
	this.instance_14.setTransform(404,326.8,1,1,0,0,0,123.8,29.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(68));

	// Layer 4
	this.instance_15 = new lib.dot();
	this.instance_15.setTransform(394.7,419.2,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_16 = new lib.dot();
	this.instance_16.setTransform(330.4,206.8,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_17 = new lib.dot();
	this.instance_17.setTransform(373.2,529.9,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_18 = new lib.dot();
	this.instance_18.setTransform(515.7,388.9,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_19 = new lib.dot();
	this.instance_19.setTransform(441.7,279.8,1.648,1.648,0,0,0,5.4,5.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_19},{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15}]}).wait(68));

	// bags
	this.instance_20 = new lib.eyebag();
	this.instance_20.setTransform(317.4,363.3,1,1,0,0,180,49.4,24);

	this.instance_21 = new lib.eyebag();
	this.instance_21.setTransform(488.1,367.8,1,1,0,0,0,49.4,24);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_21},{t:this.instance_20}]}).wait(68));

	// body
	this.instance_22 = new lib.blondie_makeup();
	this.instance_22.setTransform(87.7,260.1,1,1,0,0,0,125.7,260.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_22).wait(68));

	// red
	this.instance_23 = new lib.icolps();
	this.instance_23.setTransform(137.7,229,1,1,0,0,0,17.8,69.4);

	this.instance_24 = new lib.icound();
	this.instance_24.setTransform(696.2,466.4,1,1,0,0,0,63.8,66);

	this.instance_25 = new lib.pincet();
	this.instance_25.setTransform(649.5,397.4,1,1,-60,0,0,91.9,38.6);

	this.instance_26 = new lib.pen();
	this.instance_26.setTransform(693.1,394.6,0.866,0.866,0,0,0,12.5,157.8);

	this.instance_27 = new lib.towel();
	this.instance_27.setTransform(31,454.4,0.744,0.744,0,0,0,193.5,242);

	this.instance_28 = new lib.shelf();
	this.instance_28.setTransform(398.2,424.2,1,1,0,0,0,474.2,184.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23}]}).wait(68));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-112.9,-31.7,985.6,666.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-112.9,-31.7,985.6,666.4), new cjs.Rectangle(-112.9,-31.7,985.6,674.7), new cjs.Rectangle(-112.9,-31.7,985.6,682.8), new cjs.Rectangle(-112.9,-31.7,985.6,691), new cjs.Rectangle(-112.9,-31.7,985.6,699.1), new cjs.Rectangle(-112.9,-31.7,985.6,707.1), new cjs.Rectangle(-112.9,-31.7,985.6,715.2), new cjs.Rectangle(-112.9,-31.7,985.6,725.3), new cjs.Rectangle(-112.9,-31.7,985.6,735.6), new cjs.Rectangle(-112.9,-31.7,985.6,745.9), new cjs.Rectangle(-112.9,-31.7,985.6,756.2), new cjs.Rectangle(-112.9,-31.7,985.6,766.4), new cjs.Rectangle(-112.9,-31.7,985.6,776.7), new cjs.Rectangle(-112.9,-31.7,985.6,787), new cjs.Rectangle(-112.9,-31.7,985.6,797.4), rect=new cjs.Rectangle(-112.9,-31.7,985.6,797.2), rect, rect, rect, rect, rect, new cjs.Rectangle(-112.9,-31.7,985.6,797.4), new cjs.Rectangle(-112.9,-31.7,985.6,819), new cjs.Rectangle(-112.9,-31.7,985.6,840.8), new cjs.Rectangle(-112.9,-31.7,985.6,862.6), new cjs.Rectangle(-112.9,-31.7,985.6,884.4), new cjs.Rectangle(-112.9,-31.7,985.6,906.3), new cjs.Rectangle(-112.9,-31.7,985.6,928.1), new cjs.Rectangle(-112.9,-31.7,985.6,949.9), new cjs.Rectangle(-112.9,-31.7,985.6,971.7), new cjs.Rectangle(-112.9,-31.7,985.6,993.5), new cjs.Rectangle(-112.9,-31.7,985.6,1015.4), new cjs.Rectangle(-112.9,-31.7,985.6,1037.4), new cjs.Rectangle(-112.9,-31.7,985.6,666.2)];


(lib.animation_6 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_14 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(14).call(this.frame_14).wait(1));

	// Layer 4
	this.instance = new lib.thermal_waterani();
	this.instance.setTransform(143.3,765.3,1,1,0,0,0,41,150);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({y:283.3},11,cjs.Ease.get(1)).to({y:319.3},3).wait(1));

	// Layer 8
	this.instance_1 = new lib.creme3();
	this.instance_1.setTransform(405.1,529.4,1,1,0,0,0,56,20.8);
	this.instance_1.alpha = 0.461;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(15));

	// Layer 2
	this.instance_2 = new lib.creme2();
	this.instance_2.setTransform(399.6,414.1,1,1.141,0,0,0,127.6,56.9);
	this.instance_2.alpha = 0.461;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(15));

	// Layer 7
	this.instance_3 = new lib.forh();
	this.instance_3.setTransform(404.4,239.8,1,1.101,0,0,0,123.8,59.3);
	this.instance_3.alpha = 0.461;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(15));

	// hf
	this.instance_4 = new lib.hfmakeup0();
	this.instance_4.setTransform(426.3,211.8,1,1,0,0,0,261.9,198.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(15));

	// eyes
	this.instance_5 = new lib.eyes_blinks();
	this.instance_5.setTransform(403.9,435.5,1,1,0,0,0,138.4,136.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(15));

	// Layer 6
	this.instance_6 = new lib.brows();
	this.instance_6.setTransform(405.6,285.5,1,1,0,0,0,135.6,18.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(15));

	// cracks
	this.instance_7 = new lib.cracks();
	this.instance_7.setTransform(395.3,480.1,1,1,0,0,0,40.6,28.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(15));

	// lips
	this.instance_8 = new lib.lips00();
	this.instance_8.setTransform(398.4,483,1,1,0,0,0,61.6,34);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(15));

	// shad
	this.instance_9 = new lib.shad00();
	this.instance_9.setTransform(404,326.8,1,1,0,0,0,123.8,29.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(15));

	// Layer 4
	this.instance_10 = new lib.dot();
	this.instance_10.setTransform(394.7,419.2,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_11 = new lib.dot();
	this.instance_11.setTransform(330.4,206.8,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_12 = new lib.dot();
	this.instance_12.setTransform(373.2,529.9,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_13 = new lib.dot();
	this.instance_13.setTransform(515.7,388.9,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_14 = new lib.dot();
	this.instance_14.setTransform(441.7,279.8,1.648,1.648,0,0,0,5.4,5.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10}]}).wait(15));

	// bags
	this.instance_15 = new lib.eyebag();
	this.instance_15.setTransform(317.4,363.3,1,1,0,0,180,49.4,24);

	this.instance_16 = new lib.eyebag();
	this.instance_16.setTransform(488.1,367.8,1,1,0,0,0,49.4,24);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_16},{t:this.instance_15}]}).wait(15));

	// body
	this.instance_17 = new lib.blondie_makeup();
	this.instance_17.setTransform(87.7,260.1,1,1,0,0,0,125.7,260.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(15));

	// Layer 3
	this.instance_18 = new lib.icolps();
	this.instance_18.setTransform(137.7,229,1,1,0,0,0,17.8,69.4);

	this.instance_19 = new lib.icound();
	this.instance_19.setTransform(696.2,466.4,1,1,0,0,0,63.8,66);

	this.instance_20 = new lib.pincet();
	this.instance_20.setTransform(649.5,397.4,1,1,-60,0,0,91.9,38.6);

	this.instance_21 = new lib.pen();
	this.instance_21.setTransform(693.1,394.6,0.866,0.866,0,0,0,12.5,157.8);

	this.instance_22 = new lib.towel();
	this.instance_22.setTransform(31,454.4,0.744,0.744,0,0,0,193.5,242);

	this.instance_23 = new lib.thermal_waterani();
	this.instance_23.setTransform(752.3,378.6,0.756,0.756,0,0,0,41.1,150);

	this.instance_24 = new lib.shelf();
	this.instance_24.setTransform(398.2,424.2,1,1,0,0,0,474.2,184.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18}]}).wait(15));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-112.9,-31.7,985.6,945.3);
p.frameBounds = [rect, new cjs.Rectangle(-112.9,-31.7,985.6,861.7), new cjs.Rectangle(-112.9,-31.7,985.6,786), new cjs.Rectangle(-112.9,-31.7,985.6,718.2), rect=new cjs.Rectangle(-112.9,-31.7,985.6,666.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation_5 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_109 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(109).call(this.frame_109).wait(1));

	// Layer 11 copy
	this.instance = new lib.arr2();
	this.instance.setTransform(635.5,736.4,1,1,90,0,0,6.3,59.1);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(44).to({_off:false},0).wait(1).to({regX:3,regY:30.8,x:668.5,y:655.4},0).wait(1).to({x:672.9,y:584.5},0).wait(1).to({x:676.8,y:520.4},0).wait(1).to({x:680.4,y:463},0).wait(1).to({x:683.5,y:412.4},0).wait(1).to({x:686.2,y:368.5},0).wait(1).to({x:688.5,y:331.3},0).wait(1).to({x:690.3,y:301},0).wait(1).to({x:691.8,y:277.3},0).wait(1).to({x:692.8,y:260.5},0).wait(1).to({x:693.4,y:250.3},0).wait(1).to({regX:6.3,regY:59.1,x:665.4},0).to({regX:3,y:257},2).wait(1).to({regY:30.8,rotation:140.8,x:683.2,y:278.9},0).wait(1).to({rotation:190.4,x:660.2,y:284.7},0).wait(1).to({rotation:238.8,x:641.2,y:271.5},0).wait(1).to({rotation:285.9,x:638.2,y:249.1},0).wait(1).to({rotation:331.8,x:652.1,y:232},0).wait(1).to({rotation:376.5,x:673.5,y:229.9},0).wait(1).to({rotation:420,x:689.9,y:242.8},0).wait(1).to({rotation:462.2,x:693,y:262.9},0).wait(1).to({rotation:503.3,x:682.3,y:279.6},0).wait(1).to({rotation:543.1,x:663.8,y:285.1},0).wait(1).to({rotation:581.6,x:646.6,y:278},0).wait(1).to({rotation:619,x:637.7,y:262.2},0).wait(1).to({rotation:655.1,x:639.8,y:244.9},0).wait(1).to({rotation:690,x:651.3,y:232.4},0).wait(1).to({rotation:723.7,x:667.3,y:228.7},0).wait(1).to({rotation:756.1,x:682.1,y:234.1},0).wait(1).to({rotation:787.3,x:691.5,y:246},0).wait(1).to({rotation:817.3,x:693.4,y:260.6},0).wait(1).to({rotation:846.1,x:688.2,y:273.6},0).wait(1).to({rotation:873.7,x:677.9,y:282.3},0).wait(1).to({rotation:900,x:665.4,y:285.2},0).wait(1).to({rotation:925.1,x:653.4,y:282.5},0).wait(1).to({rotation:949,x:644.1,y:275.4},0).wait(1).to({rotation:971.6,x:638.6,y:265.8},0).wait(1).to({rotation:993.1,x:637.2,y:255.3},0).wait(1).to({rotation:1013.3,x:639.5,y:245.7},0).wait(1).to({rotation:1032.2,x:644.5,y:237.9},0).wait(1).to({rotation:1050,x:651.3,y:232.4},0).wait(1).to({rotation:1066.5,x:658.8,y:229.4},0).wait(1).to({rotation:1081.8,x:666.3,y:228.7},0).wait(1).to({rotation:1095.9,x:673.2,y:229.7},0).wait(1).to({rotation:1108.8,x:679,y:232.2},0).wait(1).to({rotation:1120.4,x:683.8,y:235.4},0).wait(1).to({rotation:1130.8,x:687.4,y:239.1},0).wait(1).to({rotation:1140,x:689.9,y:242.8},0).wait(1).to({rotation:1148,x:691.6,y:246.4},0).wait(1).to({rotation:1154.7,x:692.7,y:249.5},0).wait(1).to({rotation:1160.2,x:693.2,y:252.1},0).wait(1).to({rotation:1164.5,x:693.5,y:254.2},0).wait(1).to({rotation:1167.6,x:693.7,y:255.7},0).wait(1).to({rotation:1169.4,y:256.7},0).wait(1).to({regY:59.1,rotation:1170,x:665.4,y:257},0).wait(1).to({regY:30.8,x:693.7,y:264.3},0).wait(1).to({y:286.5},0).wait(1).to({y:323.5},0).wait(1).to({y:375.3},0).wait(1).to({y:441.9},0).wait(1).to({y:523.3},0).wait(1).to({y:619.4},0).wait(1).to({regX:6.3,regY:59.1,x:665.4,y:730.4},0).to({_off:true},1).wait(1));

	// Layer 11
	this.instance_1 = new lib.arr2();
	this.instance_1.setTransform(635.5,736.4,1,1,90,0,0,6.3,59.1);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(44).to({_off:false},0).wait(1).to({regX:3,regY:30.8,x:668.5,y:655.4},0).wait(1).to({x:672.9,y:584.5},0).wait(1).to({x:676.8,y:520.4},0).wait(1).to({x:680.4,y:463},0).wait(1).to({x:683.5,y:412.4},0).wait(1).to({x:686.2,y:368.5},0).wait(1).to({x:688.5,y:331.3},0).wait(1).to({x:690.3,y:301},0).wait(1).to({x:691.8,y:277.3},0).wait(1).to({x:692.8,y:260.5},0).wait(1).to({x:693.4,y:250.3},0).wait(1).to({regX:6.3,regY:59.1,x:665.4},0).to({regX:3,y:257,alpha:0.441},2).wait(1).to({regY:30.8,rotation:138.3,x:684.1,y:278},0).wait(1).to({rotation:185.5,x:662.6,y:285},0).wait(1).to({rotation:231.6,x:643.2,y:274.4},0).wait(1).to({rotation:276.6,x:637.4,y:253.6},0).wait(1).to({rotation:320.5,x:647.5,y:235.1},0).wait(1).to({rotation:363.3,x:667.1,y:228.7},0).wait(1).to({rotation:405,x:685.4,y:237},0).wait(1).to({rotation:445.6,x:693.6,y:254.8},0).wait(1).to({rotation:485.1,x:688.5,y:273.2},0).wait(1).to({rotation:523.5,x:673.4,y:284},0).wait(1).to({rotation:560.8,x:655.3,y:283.3},0).wait(1).to({rotation:596.9,x:641.7,y:272.3},0).wait(1).to({rotation:632,x:637.2,y:255.9},0).wait(1).to({rotation:666,x:642.5,y:240.2},0).wait(1).to({rotation:698.9,x:655.3,y:230.5},0).wait(1).to({rotation:730.7,x:670.7,y:229.1},0).wait(1).to({rotation:761.3,x:684.1,y:235.8},0).wait(1).to({rotation:790.9,x:692.1,y:247.7},0).wait(1).to({rotation:819.4,x:693.2,y:261.6},0).wait(1).to({rotation:846.7,x:688,y:273.9},0).wait(1).to({rotation:873,x:678.2,y:282.1},0).wait(1).to({rotation:898.2,x:666.2,y:285.1},0).wait(1).to({rotation:922.2,x:654.6,y:283},0).wait(1).to({rotation:945.2,x:645.3,y:276.8},0).wait(1).to({rotation:967,x:639.4,y:267.9},0).wait(1).to({rotation:987.8,x:637.2,y:257.9},0).wait(1).to({rotation:1007.4,x:638.5,y:248.4},0).wait(1).to({rotation:1026,x:642.5,y:240.2},0).wait(1).to({rotation:1043.4,x:648.6,y:234.2},0).wait(1).to({rotation:1059.8,x:655.7,y:230.4},0).wait(1).to({rotation:1075,x:663,y:228.8},0).wait(1).to({rotation:1089.2,x:670,y:229},0).wait(1).to({rotation:1102.2,x:676.2,y:230.8},0).wait(1).to({rotation:1114.2,x:681.3,y:233.6},0).wait(1).to({rotation:1125,x:685.4,y:237},0).wait(1).to({rotation:1134.7,x:688.5,y:240.6},0).wait(1).to({rotation:1143.4,x:690.7,y:244.3},0).wait(1).to({rotation:1150.9,x:692.1,y:247.7},0).wait(1).to({rotation:1157.3,x:693,y:250.8},0).wait(1).to({rotation:1162.7,x:693.4,y:253.4},0).wait(1).to({rotation:1166.9,x:693.6,y:255.4},0).wait(1).to({regY:59.1,rotation:1170,x:665.4,y:257},0).wait(1).to({regY:30.8,x:693.7,y:264.3,alpha:0.45},0).wait(1).to({y:286.5,alpha:0.476},0).wait(1).to({y:323.5,alpha:0.52},0).wait(1).to({y:375.3,alpha:0.581},0).wait(1).to({y:441.9,alpha:0.66},0).wait(1).to({y:523.3,alpha:0.756},0).wait(1).to({y:619.4,alpha:0.869},0).wait(1).to({regX:6.3,regY:59.1,x:665.4,y:730.4,alpha:1},0).to({_off:true},1).wait(1));

	// Layer 9
	this.instance_2 = new lib.arr1();
	this.instance_2.setTransform(635.6,736.4,1,1,0,0,0,6.3,59.1);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(44).to({_off:false},0).wait(1).to({regX:6.5,regY:29.5,x:640.5,y:629.1},0).wait(1).to({x:644.9,y:558.2},0).wait(1).to({x:648.8,y:494.1},0).wait(1).to({x:652.4,y:436.7},0).wait(1).to({x:655.5,y:386.1},0).wait(1).to({x:658.2,y:342.2},0).wait(1).to({x:660.5,y:305},0).wait(1).to({x:662.3,y:274.7},0).wait(1).to({x:663.8,y:251},0).wait(1).to({x:664.8,y:234.2},0).wait(1).to({x:665.4,y:224},0).wait(1).to({regX:6.3,regY:59.1,x:665.5,y:250.3},0).to({y:260.3},2).to({rotation:22},42).wait(1).to({regX:6.5,regY:29.5,rotation:21.6,x:676.5,y:240.1},0).wait(1).to({rotation:20.6,x:676,y:262},0).wait(1).to({rotation:18.9,x:675.2,y:298.4},0).wait(1).to({rotation:16.5,x:674.1,y:349.5},0).wait(1).to({rotation:13.4,x:672.4,y:415.2},0).wait(1).to({rotation:9.6,x:670.5,y:495.6},0).wait(1).to({rotation:5.2,x:668.3,y:590.8},0).wait(1).to({regX:6.3,regY:59.1,rotation:0,x:665.5,y:730.4},0).to({_off:true},1).wait(1));

	// Capa 1
	this.instance_3 = new lib.clock();
	this.instance_3.setTransform(635.8,720.7,1,1,0,0,0,93.1,97.3);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(44).to({_off:false},0).wait(1).to({regX:92.9,regY:97.1,x:640.4,y:642.9},0).wait(1).to({x:644.7,y:572},0).wait(1).to({x:648.7,y:507.8},0).wait(1).to({x:652.2,y:450.4},0).wait(1).to({x:655.3,y:399.8},0).wait(1).to({x:658,y:355.9},0).wait(1).to({x:660.3,y:318.8},0).wait(1).to({x:662.2,y:288.4},0).wait(1).to({x:663.6,y:264.8},0).wait(1).to({x:664.7,y:247.9},0).wait(1).to({x:665.3,y:237.8},0).wait(1).to({regX:93.1,regY:97.3,x:665.7,y:234.6},0).to({y:244.6},2).wait(43).to({regX:92.9,regY:97.1,x:665.5,y:251.7},0).wait(1).to({y:273.8},0).wait(1).to({y:310.5},0).wait(1).to({y:361.9},0).wait(1).to({y:428.1},0).wait(1).to({y:508.9},0).wait(1).to({y:604.4},0).wait(1).to({regX:93.1,regY:97.3,x:665.7,y:714.8},0).to({_off:true},1).wait(1));

	// Layer 3
	this.instance_4 = new lib.stick3();
	this.instance_4.setTransform(636.1,335.5,1,1,180,0,0,17,109.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).to({rotation:210,x:282.3,y:652.1},11).to({rotation:164,x:485.6,y:680.8},24).to({rotation:89},8).to({_off:true},1).wait(66));

	// Layer 8
	this.instance_5 = new lib.creme3();
	this.instance_5.setTransform(405.1,529.4,1,1,0,0,0,56,20.8);
	this.instance_5.alpha = 0.012;
	this.instance_5._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(11).to({_off:false},0).to({alpha:1},24).to({alpha:0.461},65).wait(10));

	// Layer 2
	this.instance_6 = new lib.creme2();
	this.instance_6.setTransform(399.6,407.1,1,1,0,0,0,127.6,56.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(35).to({scaleY:1.14,y:414.1,alpha:0.461},65).wait(10));

	// Layer 7
	this.instance_7 = new lib.forh();
	this.instance_7.setTransform(404.4,237.8,1,1,0,0,0,123.8,59.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(35).to({scaleY:1.1,y:239.8,alpha:0.461},65).wait(10));

	// hf
	this.instance_8 = new lib.hfmakeup0();
	this.instance_8.setTransform(426.3,211.8,1,1,0,0,0,261.9,198.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(110));

	// eyes
	this.instance_9 = new lib.eyes_blinks();
	this.instance_9.setTransform(403.9,435.5,1,1,0,0,0,138.4,136.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(110));

	// Layer 6
	this.instance_10 = new lib.brows();
	this.instance_10.setTransform(405.6,285.5,1,1,0,0,0,135.6,18.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(110));

	// cracks
	this.instance_11 = new lib.cracks();
	this.instance_11.setTransform(395.3,480.1,1,1,0,0,0,40.6,28.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_11).wait(110));

	// lips
	this.instance_12 = new lib.lips00();
	this.instance_12.setTransform(398.4,483,1,1,0,0,0,61.6,34);

	this.timeline.addTween(cjs.Tween.get(this.instance_12).wait(110));

	// shad
	this.instance_13 = new lib.shad00();
	this.instance_13.setTransform(404,326.8,1,1,0,0,0,123.8,29.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(110));

	// Layer 4
	this.instance_14 = new lib.dot();
	this.instance_14.setTransform(394.7,419.2,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_15 = new lib.dot();
	this.instance_15.setTransform(330.4,206.8,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_16 = new lib.dot();
	this.instance_16.setTransform(373.2,529.9,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_17 = new lib.dot();
	this.instance_17.setTransform(515.7,388.9,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_18 = new lib.dot();
	this.instance_18.setTransform(441.7,279.8,1.648,1.648,0,0,0,5.4,5.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15},{t:this.instance_14}]}).wait(110));

	// red
	this.instance_19 = new lib.redness();
	this.instance_19.setTransform(402.2,357.3,1,1,0,0,0,141.9,177.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_19).wait(35).to({alpha:0.012},65).to({_off:true},1).wait(9));

	// bags
	this.instance_20 = new lib.eyebag();
	this.instance_20.setTransform(317.4,363.3,1,1,0,0,180,49.4,24);

	this.instance_21 = new lib.eyebag();
	this.instance_21.setTransform(488.1,367.8,1,1,0,0,0,49.4,24);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_21},{t:this.instance_20}]}).wait(110));

	// body
	this.instance_22 = new lib.blondie_makeup();
	this.instance_22.setTransform(87.7,260.1,1,1,0,0,0,125.7,260.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_22).wait(110));

	// Layer 5
	this.instance_23 = new lib.icolps();
	this.instance_23.setTransform(137.7,229,1,1,0,0,0,17.8,69.4);

	this.instance_24 = new lib.icound();
	this.instance_24.setTransform(696.2,466.4,1,1,0,0,0,63.8,66);

	this.instance_25 = new lib.pincet();
	this.instance_25.setTransform(649.5,397.4,1,1,-60,0,0,91.9,38.6);

	this.instance_26 = new lib.pen();
	this.instance_26.setTransform(693.1,394.6,0.866,0.866,0,0,0,12.5,157.8);

	this.instance_27 = new lib.towel();
	this.instance_27.setTransform(31,454.4,0.744,0.744,0,0,0,193.5,242);

	this.instance_28 = new lib.thermal_waterani();
	this.instance_28.setTransform(752.3,378.6,0.756,0.756,0,0,0,41.1,150);

	this.instance_29 = new lib.shelf();
	this.instance_29.setTransform(398.2,424.2,1,1,0,0,0,474.2,184.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_29},{t:this.instance_28},{t:this.instance_27},{t:this.instance_26},{t:this.instance_25},{t:this.instance_24},{t:this.instance_23}]}).wait(110));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-112.9,-31.7,985.6,666.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-112.9,-31.7,985.6,679.2), new cjs.Rectangle(-112.9,-31.7,985.6,707.2), new cjs.Rectangle(-112.9,-31.7,985.6,734.9), new cjs.Rectangle(-112.9,-31.7,985.6,762.4), new cjs.Rectangle(-112.9,-31.7,985.6,789.7), new cjs.Rectangle(-112.9,-31.7,985.6,792), new cjs.Rectangle(-112.9,-31.7,985.6,794.2), new cjs.Rectangle(-112.9,-31.7,985.6,796.3), new cjs.Rectangle(-112.9,-31.7,985.6,798.2), new cjs.Rectangle(-112.9,-31.7,985.6,800), new cjs.Rectangle(-112.9,-31.7,985.6,801.7), new cjs.Rectangle(-112.9,-31.7,985.6,803.3), new cjs.Rectangle(-112.9,-31.7,985.6,804.7), new cjs.Rectangle(-112.9,-31.7,985.6,806.1), new cjs.Rectangle(-112.9,-31.7,985.6,807.3), new cjs.Rectangle(-112.9,-31.7,985.6,808.4), new cjs.Rectangle(-112.9,-31.7,985.6,809.4), new cjs.Rectangle(-112.9,-31.7,985.6,810.2), new cjs.Rectangle(-112.9,-31.7,985.6,810.9), new cjs.Rectangle(-112.9,-31.7,985.6,811.5), new cjs.Rectangle(-112.9,-31.7,985.6,812.4), new cjs.Rectangle(-112.9,-31.7,985.6,814.3), new cjs.Rectangle(-112.9,-31.7,985.6,816), new cjs.Rectangle(-112.9,-31.7,985.6,817.4), new cjs.Rectangle(-112.9,-31.7,985.6,818.9), new cjs.Rectangle(-112.9,-31.7,985.6,820.2), new cjs.Rectangle(-112.9,-31.7,985.6,821.4), new cjs.Rectangle(-112.9,-31.7,985.6,822.5), new cjs.Rectangle(-112.9,-31.7,985.6,823.5), new cjs.Rectangle(-112.9,-31.7,985.6,820.3), new cjs.Rectangle(-112.9,-31.7,985.6,814.4), new cjs.Rectangle(-112.9,-31.7,985.6,805.7), new cjs.Rectangle(-112.9,-31.7,985.6,794.4), new cjs.Rectangle(-112.9,-31.7,985.6,781.3), new cjs.Rectangle(-112.9,-31.7,985.6,765.9), new cjs.Rectangle(-112.9,-31.7,985.6,749.4), new cjs.Rectangle(-112.9,-31.7,985.6,737.1), new cjs.Rectangle(-112.9,-31.7,985.6,849.7), new cjs.Rectangle(-112.9,-31.7,985.6,772.1), new cjs.Rectangle(-112.9,-31.7,985.6,701.2), rect=new cjs.Rectangle(-112.9,-31.7,985.6,666.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-112.9,-31.7,985.6,733.6), new cjs.Rectangle(-112.9,-31.7,985.6,843.8), new cjs.Rectangle(-112.9,-31.7,985.6,666.2)];


(lib.animation_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_73 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(73).call(this.frame_73).wait(1));

	// Layer 3
	this.instance = new lib.stick3();
	this.instance.setTransform(636.1,335.5,1,1,180,0,0,17,109.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:210,x:202.1,y:514},11).to({rotation:179,x:403.8,y:542.9},24).to({regY:109.2,rotation:144,x:593.2,y:505.1},27).to({regY:109.3,rotation:180,x:636.1,y:335.5},11).wait(1));

	// Layer 5 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("EAA+AoyIAAhXIgMAAIAA6dIOsAAIAAb0g");
	var mask_graphics_1 = new cjs.Graphics().p("EABhAoXIAAhYIgMAAIAA6dIOsAAIAAb1g");
	var mask_graphics_2 = new cjs.Graphics().p("EACEAn7IAAhYIgMAAIAA6dIOsAAIAAb1g");
	var mask_graphics_3 = new cjs.Graphics().p("EACnAnfIAAhXIgMAAIAA6dIOsAAIAAb0g");
	var mask_graphics_4 = new cjs.Graphics().p("EADKAnDIAAhXIgMAAIAA6dIOsAAIAAb0g");
	var mask_graphics_5 = new cjs.Graphics().p("EADtAmoIAAhYIgMAAIAA6dIOsAAIAAb1g");
	var mask_graphics_6 = new cjs.Graphics().p("EAEQAmMIAAhYIgMAAIAA6dIOsAAIAAb1g");
	var mask_graphics_7 = new cjs.Graphics().p("EAEzAlwIAAhXIgMAAIAA6dIOsAAIAAb0g");
	var mask_graphics_8 = new cjs.Graphics().p("EAFWAlUIAAhXIgMAAIAA6dIOsAAIAAb0g");
	var mask_graphics_9 = new cjs.Graphics().p("EAF5Ak5IAAhYIgMAAIAA6dIOsAAIAAb1g");
	var mask_graphics_10 = new cjs.Graphics().p("EAGcAkdIAAhYIgMAAIAA6dIOsAAIAAb1g");
	var mask_graphics_11 = new cjs.Graphics().p("EAGCAkdIAAhYIgNAAIAA6dIPhAAIAAb1g");
	var mask_graphics_12 = new cjs.Graphics().p("EAFoAkdIAAhYIgNAAIAA6dIQWAAIAAb1g");
	var mask_graphics_13 = new cjs.Graphics().p("EAFPAkdIAAhYIgPAAIAA6dIRMAAIAAb1g");
	var mask_graphics_14 = new cjs.Graphics().p("EAE1AkdIAAhYIgQAAIAA6dISBAAIAAb1g");
	var mask_graphics_15 = new cjs.Graphics().p("EAEbAkdIAAhYIgQAAIAA6dIS2AAIAAb1g");
	var mask_graphics_16 = new cjs.Graphics().p("EAEBAkdIAAhYIgRAAIAA6dITrAAIAAb1g");
	var mask_graphics_17 = new cjs.Graphics().p("EADnAkdIAAhYIgRAAIAA6dIUgAAIAAb1g");
	var mask_graphics_18 = new cjs.Graphics().p("EADNAkdIAAhYIgSAAIAA6dIVVAAIAAb1g");
	var mask_graphics_19 = new cjs.Graphics().p("EACzAkdIAAhYIgTAAIAA6dIWLAAIAAb1g");
	var mask_graphics_20 = new cjs.Graphics().p("EACZAkdIAAhYIgTAAIAA6dIXAAAIAAb1g");
	var mask_graphics_21 = new cjs.Graphics().p("EACAAkdIAAhYIgVAAIAA6dIX1AAIAAb1g");
	var mask_graphics_22 = new cjs.Graphics().p("EABmAkdIAAhYIgVAAIAA6dIYqAAIAAb1g");
	var mask_graphics_23 = new cjs.Graphics().p("EABMAkdIAAhYIgWAAIAA6dIZfAAIAAb1g");
	var mask_graphics_24 = new cjs.Graphics().p("EAAyAkdIAAhYIgXAAIAA6dIaVAAIAAb1g");
	var mask_graphics_25 = new cjs.Graphics().p("EAAYAkdIAAhYIgXAAIAA6dIbKAAIAAb1g");
	var mask_graphics_26 = new cjs.Graphics().p("EAAAAkdIAAhYIgYAAIAA6dIb9AAIAAb1g");
	var mask_graphics_27 = new cjs.Graphics().p("EgAaAkdIAAhYIgYAAIAA6dIcyAAIAAb1g");
	var mask_graphics_28 = new cjs.Graphics().p("EgA0AkdIAAhYIgZAAIAA6dIdnAAIAAb1g");
	var mask_graphics_29 = new cjs.Graphics().p("EgBOAkdIAAhYIgZAAIAA6dIecAAIAAb1g");
	var mask_graphics_30 = new cjs.Graphics().p("EgBnAkdIAAhYIgbAAIAA6dIfSAAIAAb1g");
	var mask_graphics_31 = new cjs.Graphics().p("EgCBAkdIAAhYIgcAAIAA6dMAgHAAAIAAb1g");
	var mask_graphics_32 = new cjs.Graphics().p("EgCbAkdIAAhYIgcAAIAA6dMAg8AAAIAAb1g");
	var mask_graphics_33 = new cjs.Graphics().p("EgC1AkdIAAhYIgdAAIAA6dMAhxAAAIAAb1g");
	var mask_graphics_34 = new cjs.Graphics().p("EgDPAkdIAAhYIgdAAIAA6dMAimAAAIAAb1g");
	var mask_graphics_35 = new cjs.Graphics().p("EgDpAkdIAAhYIgeAAIAA6dMAjcAAAIAAb1g");
	var mask_graphics_36 = new cjs.Graphics().p("EgEDAkdIAAhYIgeAAIAA6dMAkQAAAIAAb1g");
	var mask_graphics_37 = new cjs.Graphics().p("EgEcAkdIAAhYIggAAIAA6dMAlFAAAIAAb1g");
	var mask_graphics_38 = new cjs.Graphics().p("EgE2AkdIAAhYIggAAIAA6dMAl6AAAIAAb1g");
	var mask_graphics_39 = new cjs.Graphics().p("EgFQAkdIAAhYIghAAIAA6dMAmvAAAIAAb1g");
	var mask_graphics_40 = new cjs.Graphics().p("EgFqAkdIAAhYIghAAIAA6dMAnkAAAIAAb1g");
	var mask_graphics_41 = new cjs.Graphics().p("EgGEAkdIAAhYIgiAAIAA6dMAoZAAAIAAb1g");
	var mask_graphics_42 = new cjs.Graphics().p("EgGdAkdIAAhYIgjAAIAA6dMApOAAAIAAb1g");
	var mask_graphics_43 = new cjs.Graphics().p("EgG3AkdIAAhYIgkAAIAA6dMAqDAAAIAAb1g");
	var mask_graphics_44 = new cjs.Graphics().p("EgHRAkdIAAhYIgkAAIAA6dMAq4AAAIAAb1g");
	var mask_graphics_45 = new cjs.Graphics().p("EgHrAkdIAAhYIglAAIAA6dMArtAAAIAAb1g");
	var mask_graphics_46 = new cjs.Graphics().p("EgIEAkdIAAhYIgmAAIAA6dMAsiAAAIAAb1g");
	var mask_graphics_47 = new cjs.Graphics().p("EgIeAkdIAAhYIgnAAIAA6dMAtXAAAIAAb1g");
	var mask_graphics_48 = new cjs.Graphics().p("EgI4AkdIAAhYIgnAAIAA6dMAuMAAAIAAb1g");
	var mask_graphics_49 = new cjs.Graphics().p("EgJSAkdIAAhYIgoAAIAA6dMAvBAAAIAAb1g");
	var mask_graphics_50 = new cjs.Graphics().p("EgJsAkdIAAhYIgoAAIAA6dMAv2AAAIAAb1g");
	var mask_graphics_51 = new cjs.Graphics().p("EgKFAkdIAAhYIgqAAIAA6dMAwrAAAIAAb1g");
	var mask_graphics_52 = new cjs.Graphics().p("EgKfAkdIAAhYIgqAAIAA6dMAxgAAAIAAb1g");
	var mask_graphics_53 = new cjs.Graphics().p("EgK5AkdIAAhYIgrAAIAA6dMAyVAAAIAAb1g");
	var mask_graphics_54 = new cjs.Graphics().p("EgLTAkdIAAhYIgrAAIAA6dMAzKAAAIAAb1g");
	var mask_graphics_55 = new cjs.Graphics().p("EgLtAkdIAAhYIgsAAIAA6dMAz/AAAIAAb1g");
	var mask_graphics_56 = new cjs.Graphics().p("EgMGAkdIAAhYIgtAAIAA6dMA00AAAIAAb1g");
	var mask_graphics_57 = new cjs.Graphics().p("EgMgAkdIAAhYIguAAIAA6dMA1pAAAIAAb1g");
	var mask_graphics_58 = new cjs.Graphics().p("EgM6AkdIAAhYIguAAIAA6dMA2eAAAIAAb1g");
	var mask_graphics_59 = new cjs.Graphics().p("EgNUAkdIAAhYIgvAAIAA6dMA3TAAAIAAb1g");
	var mask_graphics_60 = new cjs.Graphics().p("EgNtAkdIAAhYIgwAAIAA6dMA4IAAAIAAb1g");
	var mask_graphics_61 = new cjs.Graphics().p("EgOHAkdIAAhYIgxAAIAA6dMA49AAAIAAb1g");
	var mask_graphics_62 = new cjs.Graphics().p("EgOhAkdIAAhYIgxAAIAA6dMA5yAAAIAAb1g");
	var mask_graphics_63 = new cjs.Graphics().p("EgOhAkdIAAhYIgxAAIAA6dMA5yAAAIAAb1g");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:99,y:261.1}).wait(1).to({graphics:mask_graphics_1,x:102.5,y:258.3}).wait(1).to({graphics:mask_graphics_2,x:106,y:255.5}).wait(1).to({graphics:mask_graphics_3,x:109.5,y:252.8}).wait(1).to({graphics:mask_graphics_4,x:113,y:250}).wait(1).to({graphics:mask_graphics_5,x:116.5,y:247.2}).wait(1).to({graphics:mask_graphics_6,x:120,y:244.4}).wait(1).to({graphics:mask_graphics_7,x:123.5,y:241.7}).wait(1).to({graphics:mask_graphics_8,x:127,y:238.9}).wait(1).to({graphics:mask_graphics_9,x:130.5,y:236.1}).wait(1).to({graphics:mask_graphics_10,x:134,y:233.4}).wait(1).to({graphics:mask_graphics_11,x:136.7,y:233.4}).wait(1).to({graphics:mask_graphics_12,x:139.3,y:233.4}).wait(1).to({graphics:mask_graphics_13,x:142,y:233.4}).wait(1).to({graphics:mask_graphics_14,x:144.7,y:233.4}).wait(1).to({graphics:mask_graphics_15,x:147.3,y:233.4}).wait(1).to({graphics:mask_graphics_16,x:150,y:233.4}).wait(1).to({graphics:mask_graphics_17,x:152.6,y:233.4}).wait(1).to({graphics:mask_graphics_18,x:155.3,y:233.4}).wait(1).to({graphics:mask_graphics_19,x:158,y:233.4}).wait(1).to({graphics:mask_graphics_20,x:160.6,y:233.4}).wait(1).to({graphics:mask_graphics_21,x:163.3,y:233.4}).wait(1).to({graphics:mask_graphics_22,x:165.9,y:233.4}).wait(1).to({graphics:mask_graphics_23,x:168.6,y:233.4}).wait(1).to({graphics:mask_graphics_24,x:171.3,y:233.4}).wait(1).to({graphics:mask_graphics_25,x:173.9,y:233.4}).wait(1).to({graphics:mask_graphics_26,x:176.6,y:233.4}).wait(1).to({graphics:mask_graphics_27,x:179.2,y:233.4}).wait(1).to({graphics:mask_graphics_28,x:181.9,y:233.4}).wait(1).to({graphics:mask_graphics_29,x:184.5,y:233.4}).wait(1).to({graphics:mask_graphics_30,x:187.2,y:233.4}).wait(1).to({graphics:mask_graphics_31,x:189.9,y:233.4}).wait(1).to({graphics:mask_graphics_32,x:192.5,y:233.4}).wait(1).to({graphics:mask_graphics_33,x:195.2,y:233.4}).wait(1).to({graphics:mask_graphics_34,x:197.8,y:233.4}).wait(1).to({graphics:mask_graphics_35,x:200.5,y:233.4}).wait(1).to({graphics:mask_graphics_36,x:203.1,y:233.4}).wait(1).to({graphics:mask_graphics_37,x:205.8,y:233.4}).wait(1).to({graphics:mask_graphics_38,x:208.4,y:233.4}).wait(1).to({graphics:mask_graphics_39,x:211.1,y:233.4}).wait(1).to({graphics:mask_graphics_40,x:213.7,y:233.4}).wait(1).to({graphics:mask_graphics_41,x:216.4,y:233.4}).wait(1).to({graphics:mask_graphics_42,x:219,y:233.4}).wait(1).to({graphics:mask_graphics_43,x:221.7,y:233.4}).wait(1).to({graphics:mask_graphics_44,x:224.3,y:233.4}).wait(1).to({graphics:mask_graphics_45,x:227,y:233.4}).wait(1).to({graphics:mask_graphics_46,x:229.6,y:233.4}).wait(1).to({graphics:mask_graphics_47,x:232.3,y:233.4}).wait(1).to({graphics:mask_graphics_48,x:234.9,y:233.4}).wait(1).to({graphics:mask_graphics_49,x:237.6,y:233.4}).wait(1).to({graphics:mask_graphics_50,x:240.2,y:233.4}).wait(1).to({graphics:mask_graphics_51,x:242.9,y:233.4}).wait(1).to({graphics:mask_graphics_52,x:245.5,y:233.4}).wait(1).to({graphics:mask_graphics_53,x:248.2,y:233.4}).wait(1).to({graphics:mask_graphics_54,x:250.8,y:233.4}).wait(1).to({graphics:mask_graphics_55,x:253.5,y:233.4}).wait(1).to({graphics:mask_graphics_56,x:256.1,y:233.4}).wait(1).to({graphics:mask_graphics_57,x:258.8,y:233.4}).wait(1).to({graphics:mask_graphics_58,x:261.4,y:233.4}).wait(1).to({graphics:mask_graphics_59,x:264.1,y:233.4}).wait(1).to({graphics:mask_graphics_60,x:266.7,y:233.4}).wait(1).to({graphics:mask_graphics_61,x:269.4,y:233.4}).wait(1).to({graphics:mask_graphics_62,x:272,y:233.4}).wait(1).to({graphics:mask_graphics_63,x:272,y:233.4}).wait(11));

	// Layer 2
	this.instance_1 = new lib.creme2();
	this.instance_1.setTransform(399.6,407.1,1,1,0,0,0,127.6,56.9);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.instance_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(10).to({_off:false},0).to({alpha:1},52).wait(12));

	// Layer 7
	this.instance_2 = new lib.forh();
	this.instance_2.setTransform(404.4,237.8,1,1,0,0,0,123.8,59.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(74));

	// hf
	this.instance_3 = new lib.hfmakeup0();
	this.instance_3.setTransform(426.3,211.8,1,1,0,0,0,261.9,198.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(74));

	// eyes
	this.instance_4 = new lib.eyes_blinks();
	this.instance_4.setTransform(403.9,435.5,1,1,0,0,0,138.4,136.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(74));

	// Layer 6
	this.instance_5 = new lib.brows();
	this.instance_5.setTransform(405.6,285.5,1,1,0,0,0,135.6,18.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(74));

	// cracks
	this.instance_6 = new lib.cracks();
	this.instance_6.setTransform(395.3,480.1,1,1,0,0,0,40.6,28.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(74));

	// lips
	this.instance_7 = new lib.lips00();
	this.instance_7.setTransform(398.4,483,1,1,0,0,0,61.6,34);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(74));

	// shad
	this.instance_8 = new lib.shad00();
	this.instance_8.setTransform(404,326.8,1,1,0,0,0,123.8,29.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(74));

	// Layer 4
	this.instance_9 = new lib.dot();
	this.instance_9.setTransform(394.7,419.2,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_10 = new lib.dot();
	this.instance_10.setTransform(330.4,206.8,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_11 = new lib.dot();
	this.instance_11.setTransform(373.2,529.9,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_12 = new lib.dot();
	this.instance_12.setTransform(515.7,388.9,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_13 = new lib.dot();
	this.instance_13.setTransform(441.7,279.8,1.648,1.648,0,0,0,5.4,5.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9}]}).wait(74));

	// red
	this.instance_14 = new lib.redness();
	this.instance_14.setTransform(402.2,357.3,1,1,0,0,0,141.9,177.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(74));

	// bags
	this.instance_15 = new lib.eyebag();
	this.instance_15.setTransform(317.4,363.3,1,1,0,0,180,49.4,24);

	this.instance_16 = new lib.eyebag();
	this.instance_16.setTransform(488.1,367.8,1,1,0,0,0,49.4,24);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_16},{t:this.instance_15}]}).wait(74));

	// body
	this.instance_17 = new lib.blondie_makeup();
	this.instance_17.setTransform(87.7,260.1,1,1,0,0,0,125.7,260.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_17).wait(74));

	// Layer 8
	this.instance_18 = new lib.icolps();
	this.instance_18.setTransform(137.7,229,1,1,0,0,0,17.8,69.4);

	this.instance_19 = new lib.icound();
	this.instance_19.setTransform(696.2,466.4,1,1,0,0,0,63.8,66);

	this.instance_20 = new lib.pincet();
	this.instance_20.setTransform(649.5,397.4,1,1,-60,0,0,91.9,38.6);

	this.instance_21 = new lib.pen();
	this.instance_21.setTransform(693.1,394.6,0.866,0.866,0,0,0,12.5,157.8);

	this.instance_22 = new lib.towel();
	this.instance_22.setTransform(31,454.4,0.744,0.744,0,0,0,193.5,242);

	this.instance_23 = new lib.thermal_waterani();
	this.instance_23.setTransform(752.3,378.6,0.756,0.756,0,0,0,41.1,150);

	this.instance_24 = new lib.shelf();
	this.instance_24.setTransform(398.2,424.2,1,1,0,0,0,474.2,184.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18}]}).wait(74));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-112.9,-31.7,985.6,666.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-112.9,-31.7,985.6,667.3), new cjs.Rectangle(-112.9,-31.7,985.6,668.8), new cjs.Rectangle(-112.9,-31.7,985.6,670.1), new cjs.Rectangle(-112.9,-31.7,985.6,671.6), new cjs.Rectangle(-112.9,-31.7,985.6,672.9), new cjs.Rectangle(-112.9,-31.7,985.6,674.1), new cjs.Rectangle(-112.9,-31.7,985.6,675.3), new cjs.Rectangle(-112.9,-31.7,985.6,676.4), new cjs.Rectangle(-112.9,-31.7,985.6,677.5), new cjs.Rectangle(-112.9,-31.7,985.6,678.5), new cjs.Rectangle(-112.9,-31.7,985.6,679.5), new cjs.Rectangle(-112.9,-31.7,985.6,680.4), new cjs.Rectangle(-112.9,-31.7,985.6,681.2), new cjs.Rectangle(-112.9,-31.7,985.6,682), new cjs.Rectangle(-112.9,-31.7,985.6,682.8), new cjs.Rectangle(-112.9,-31.7,985.6,684.3), new cjs.Rectangle(-112.9,-31.7,985.6,683.2), new cjs.Rectangle(-112.9,-31.7,985.6,682.2), new cjs.Rectangle(-112.9,-31.7,985.6,681), new cjs.Rectangle(-112.9,-31.7,985.6,679.9), new cjs.Rectangle(-112.9,-31.7,985.6,678.7), new cjs.Rectangle(-112.9,-31.7,985.6,677.5), new cjs.Rectangle(-112.9,-31.7,985.6,676.1), new cjs.Rectangle(-112.9,-31.7,985.6,674.7), new cjs.Rectangle(-112.9,-31.7,985.6,673.3), new cjs.Rectangle(-112.9,-31.7,985.6,671.8), new cjs.Rectangle(-112.9,-31.7,985.6,670.2), new cjs.Rectangle(-112.9,-31.7,985.6,668.6), new cjs.Rectangle(-112.9,-31.7,985.6,666.9), rect=new cjs.Rectangle(-112.9,-31.7,985.6,666.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_62 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(62).call(this.frame_62).wait(1));

	// Layer 3
	this.instance = new lib.stick3();
	this.instance.setTransform(654.1,183.6,1,1,0,0,0,17,109.3);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({rotation:165,x:333.4,y:365.5},19).to({rotation:195,x:455.4},32).to({rotation:180,x:636.1,y:335.5},11).wait(1));

	// Layer 7
	this.instance_1 = new lib.forh();
	this.instance_1.setTransform(343.9,237.8,0.511,1,0,0,0,123.8,59.3);
	this.instance_1.alpha = 0.012;
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(19).to({_off:false},0).to({scaleX:1,x:404.4,alpha:1},32).wait(12));

	// hf
	this.instance_2 = new lib.hfmakeup0();
	this.instance_2.setTransform(426.3,211.8,1,1,0,0,0,261.9,198.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(63));

	// eyes
	this.instance_3 = new lib.eyes_blinks();
	this.instance_3.setTransform(403.9,435.5,1,1,0,0,0,138.4,136.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(63));

	// Layer 6
	this.instance_4 = new lib.brows();
	this.instance_4.setTransform(405.6,285.5,1,1,0,0,0,135.6,18.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(63));

	// cracks
	this.instance_5 = new lib.cracks();
	this.instance_5.setTransform(395.3,480.1,1,1,0,0,0,40.6,28.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(63));

	// lips
	this.instance_6 = new lib.lips00();
	this.instance_6.setTransform(398.4,483,1,1,0,0,0,61.6,34);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(63));

	// shad
	this.instance_7 = new lib.shad00();
	this.instance_7.setTransform(404,326.8,1,1,0,0,0,123.8,29.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(63));

	// Layer 4
	this.instance_8 = new lib.dot();
	this.instance_8.setTransform(394.7,419.2,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_9 = new lib.dot();
	this.instance_9.setTransform(330.4,206.8,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_10 = new lib.dot();
	this.instance_10.setTransform(373.2,529.9,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_11 = new lib.dot();
	this.instance_11.setTransform(515.7,388.9,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_12 = new lib.dot();
	this.instance_12.setTransform(441.7,279.8,1.648,1.648,0,0,0,5.4,5.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8}]}).wait(63));

	// red
	this.instance_13 = new lib.redness();
	this.instance_13.setTransform(402.2,357.3,1,1,0,0,0,141.9,177.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_13).wait(63));

	// bags
	this.instance_14 = new lib.eyebag();
	this.instance_14.setTransform(317.4,363.3,1,1,0,0,180,49.4,24);

	this.instance_15 = new lib.eyebag();
	this.instance_15.setTransform(488.1,367.8,1,1,0,0,0,49.4,24);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_15},{t:this.instance_14}]}).wait(63));

	// body
	this.instance_16 = new lib.blondie_makeup();
	this.instance_16.setTransform(87.7,260.1,1,1,0,0,0,125.7,260.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_16).wait(63));

	// Layer 2
	this.instance_17 = new lib.icolps();
	this.instance_17.setTransform(137.7,229,1,1,0,0,0,17.8,69.4);

	this.instance_18 = new lib.icound();
	this.instance_18.setTransform(696.2,466.4,1,1,0,0,0,63.8,66);

	this.instance_19 = new lib.pincet();
	this.instance_19.setTransform(649.5,397.4,1,1,-60,0,0,91.9,38.6);

	this.instance_20 = new lib.pen();
	this.instance_20.setTransform(693.1,394.6,0.866,0.866,0,0,0,12.5,157.8);

	this.instance_21 = new lib.towel();
	this.instance_21.setTransform(31,454.4,0.744,0.744,0,0,0,193.5,242);

	this.instance_22 = new lib.thermal_waterani();
	this.instance_22.setTransform(752.3,378.6,0.756,0.756,0,0,0,41.1,150);

	this.instance_23 = new lib.shelf();
	this.instance_23.setTransform(398.2,424.2,1,1,0,0,0,474.2,184.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19},{t:this.instance_18},{t:this.instance_17}]}).wait(63));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-112.9,-31.7,985.6,666.2);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.animation_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_51 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(51).call(this.frame_51).wait(1));

	// Слой 3
	this.instance = new lib.mask1();
	this.instance.setTransform(49.4,228.4,0.757,0.757,0,0,0,81,81);

	this.timeline.addTween(cjs.Tween.get(this.instance).to({_off:true},1).wait(51));

	// Layer 5 (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	var mask_graphics_0 = new cjs.Graphics().p("EgkFA38MAAAhv4MBFVAAAIAACXIC2AAMAAABthg");
	var mask_graphics_13 = new cjs.Graphics().p("EABEAiBQhggRithPQjYhjgzgRQhygnhBAVQg9gQhGgPQi3gnkAggQjngZgqgIQjRgTmfhCIjDgfMAAAg8gMBGGAAAIAACMICFAAMAAAA+lQieAPlmA1QoZBPkSA9g");

	this.timeline.addTween(cjs.Tween.get(mask).to({graphics:mask_graphics_0,x:627.2,y:312.1}).wait(13).to({graphics:mask_graphics_13,x:627.2,y:171.7}).wait(39));

	// Layer 3
	this.instance_1 = new lib.stick();
	this.instance_1.setTransform(748.2,733.5,1,1,0,0,0,17,109.3);

	this.instance_2 = new lib.stick3();
	this.instance_2.setTransform(670.4,299.2,0.999,0.999,23.3,0,0,16.9,109.3);
	this.instance_2._off = true;

	this.instance_1.mask = this.instance_2.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({x:726.2,y:172.6},10).to({x:664.1},4).to({regY:109.2,rotation:15,x:670.5,y:299.1},5).to({regX:16.9,scaleX:1,scaleY:1,rotation:22.1,x:667.5},4).to({regX:17,scaleX:1,scaleY:1,rotation:15,x:670.5},4).to({_off:true,regX:16.9,regY:109.3,scaleX:1,scaleY:1,rotation:23.3,x:670.4,y:299.2},4).wait(21));
	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(27).to({_off:false},4).to({regX:17,regY:109.2,scaleX:1,scaleY:1,rotation:15,x:670.5,y:299.1},5).to({regY:109.3,rotation:0,x:654.1,y:183.6},7).wait(9));

	// Layer 2
	this.instance_3 = new lib.mask1();
	this.instance_3.setTransform(633.2,681.1,1,1,0,0,0,81,81);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).to({x:623.2,y:405.9},11).wait(32).to({y:650},7).to({_off:true},1).wait(1));

	// hf
	this.instance_4 = new lib.hfmakeup0();
	this.instance_4.setTransform(426.3,211.8,1,1,0,0,0,261.9,198.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(52));

	// eyes
	this.instance_5 = new lib.eyes_blinks();
	this.instance_5.setTransform(403.9,435.5,1,1,0,0,0,138.4,136.7);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(52));

	// Layer 6
	this.instance_6 = new lib.brows();
	this.instance_6.setTransform(405.6,285.5,1,1,0,0,0,135.6,18.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(52));

	// cracks
	this.instance_7 = new lib.cracks();
	this.instance_7.setTransform(395.3,480.1,1,1,0,0,0,40.6,28.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(52));

	// lips
	this.instance_8 = new lib.lips00();
	this.instance_8.setTransform(398.4,483,1,1,0,0,0,61.6,34);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(52));

	// shad
	this.instance_9 = new lib.shad00();
	this.instance_9.setTransform(404,326.8,1,1,0,0,0,123.8,29.8);

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(52));

	// Layer 4
	this.instance_10 = new lib.dot();
	this.instance_10.setTransform(394.7,419.2,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_11 = new lib.dot();
	this.instance_11.setTransform(330.4,206.8,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_12 = new lib.dot();
	this.instance_12.setTransform(373.2,529.9,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_13 = new lib.dot();
	this.instance_13.setTransform(515.7,388.9,1.183,1.183,0,0,0,5.4,5.4);

	this.instance_14 = new lib.dot();
	this.instance_14.setTransform(441.7,279.8,1.648,1.648,0,0,0,5.4,5.4);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10}]}).wait(52));

	// red
	this.instance_15 = new lib.redness();
	this.instance_15.setTransform(402.2,357.3,1,1,0,0,0,141.9,177.3);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(52));

	// bags
	this.instance_16 = new lib.eyebag();
	this.instance_16.setTransform(317.4,363.3,1,1,0,0,180,49.4,24);

	this.instance_17 = new lib.eyebag();
	this.instance_17.setTransform(488.1,367.8,1,1,0,0,0,49.4,24);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_17},{t:this.instance_16}]}).wait(52));

	// body
	this.instance_18 = new lib.blondie_makeup();
	this.instance_18.setTransform(87.7,260.1,1,1,0,0,0,125.7,260.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_18).wait(52));

	// Layer 7
	this.instance_19 = new lib.icolps();
	this.instance_19.setTransform(137.7,229,1,1,0,0,0,17.8,69.4);

	this.instance_20 = new lib.icound();
	this.instance_20.setTransform(696.2,466.4,1,1,0,0,0,63.8,66);

	this.instance_21 = new lib.pincet();
	this.instance_21.setTransform(649.5,397.4,1,1,-60,0,0,91.9,38.6);

	this.instance_22 = new lib.pen();
	this.instance_22.setTransform(693.1,394.6,0.866,0.866,0,0,0,12.5,157.8);

	this.instance_23 = new lib.towel();
	this.instance_23.setTransform(31,454.4,0.744,0.744,0,0,0,193.5,242);

	this.instance_24 = new lib.thermal_waterani();
	this.instance_24.setTransform(752.3,378.6,0.756,0.756,0,0,0,41.1,150);

	this.instance_25 = new lib.shelf();
	this.instance_25.setTransform(398.2,424.2,1,1,0,0,0,474.2,184.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_25},{t:this.instance_24},{t:this.instance_23},{t:this.instance_22},{t:this.instance_21},{t:this.instance_20},{t:this.instance_19}]}).wait(52));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-112.9,-31.7,985.6,782.3);
p.frameBounds = [rect, new cjs.Rectangle(-112.9,-31.7,985.6,757.3), new cjs.Rectangle(-112.9,-31.7,985.6,732.3), new cjs.Rectangle(-112.9,-31.7,985.6,707.3), new cjs.Rectangle(-112.9,-31.7,985.6,701.9), rect=new cjs.Rectangle(-112.9,-31.7,985.6,666.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-112.9,-31.7,985.6,681.5), new cjs.Rectangle(-112.9,-31.7,985.6,716.4), new cjs.Rectangle(-112.9,-31.7,985.6,751.2), new cjs.Rectangle(-112.9,-31.7,985.6,666.2)];


(lib.curtain_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{mid:22,end:59});

	// timeline functions:
	this.frame_59 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(59).call(this.frame_59).wait(1));

	// logo
	this.instance = new lib.curtain_4_mc();
	this.instance.setTransform(600,300);
	this.instance.alpha = 0.012;
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(14).to({_off:false},0).wait(1).to({alpha:0.211},0).wait(1).to({alpha:0.41},0).wait(1).to({alpha:0.609},0).wait(1).to({alpha:0.801},0).wait(1).to({alpha:1},0).wait(10).to({alpha:0.91},0).wait(1).to({alpha:0.82},0).wait(1).to({alpha:0.73},0).wait(1).to({alpha:0.641},0).wait(1).to({alpha:0.551},0).wait(1).to({alpha:0.461},0).wait(1).to({alpha:0.371},0).wait(1).to({alpha:0.281},0).wait(1).to({alpha:0.191},0).wait(1).to({alpha:0.102},0).wait(1).to({alpha:0.012},0).to({_off:true},1).wait(20));

	// curtain_1
	this.instance_1 = new lib.curtain_1_mc();
	this.instance_1.setTransform(-1000,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(2).to({x:-944.4},0).wait(1).to({x:-888.9},0).wait(1).to({x:-833.3},0).wait(1).to({x:-777.7},0).wait(1).to({x:-722.2},0).wait(1).to({x:-666.6},0).wait(1).to({x:-611.1},0).wait(1).to({x:-555.5},0).wait(1).to({x:-500},0).wait(1).to({x:-444.4},0).wait(1).to({x:-388.9},0).wait(1).to({x:-333.3},0).wait(1).to({x:-277.7},0).wait(1).to({x:-222.2},0).wait(1).to({x:-166.6},0).wait(1).to({x:-111.1},0).wait(1).to({x:-55.5},0).wait(1).to({x:0},0).wait(10).to({x:-33.3},0).wait(1).to({x:-66.6},0).wait(1).to({x:-100},0).wait(1).to({x:-133.3},0).wait(1).to({x:-166.6},0).wait(1).to({x:-200},0).wait(1).to({x:-233.3},0).wait(1).to({x:-266.6},0).wait(1).to({x:-300},0).wait(1).to({x:-333.3},0).wait(1).to({x:-366.6},0).wait(1).to({x:-400},0).wait(1).to({x:-433.3},0).wait(1).to({x:-466.6},0).wait(1).to({x:-500},0).wait(1).to({x:-533.3},0).wait(1).to({x:-566.6},0).wait(1).to({x:-600},0).wait(1).to({x:-633.3},0).wait(1).to({x:-666.6},0).wait(1).to({x:-700},0).wait(1).to({x:-733.3},0).wait(1).to({x:-766.6},0).wait(1).to({x:-800},0).wait(1).to({x:-833.3},0).wait(1).to({x:-866.6},0).wait(1).to({x:-900},0).wait(1).to({x:-933.3},0).wait(1).to({x:-966.6},0).wait(1).to({x:-1000},0).wait(2));

	// curtain_2
	this.instance_2 = new lib.curtain_2_mc();
	this.instance_2.setTransform(1000,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(2).to({x:944.5},0).wait(1).to({x:888.9},0).wait(1).to({x:833.4},0).wait(1).to({x:777.8},0).wait(1).to({x:722.2},0).wait(1).to({x:666.7},0).wait(1).to({x:611.1},0).wait(1).to({x:555.6},0).wait(1).to({x:500},0).wait(1).to({x:444.5},0).wait(1).to({x:388.9},0).wait(1).to({x:333.4},0).wait(1).to({x:277.8},0).wait(1).to({x:222.3},0).wait(1).to({x:166.7},0).wait(1).to({x:111.1},0).wait(1).to({x:55.6},0).wait(1).to({x:0},0).wait(10).to({x:33.4},0).wait(1).to({x:66.7},0).wait(1).to({x:100},0).wait(1).to({x:133.4},0).wait(1).to({x:166.7},0).wait(1).to({x:200},0).wait(1).to({x:233.4},0).wait(1).to({x:266.7},0).wait(1).to({x:300},0).wait(1).to({x:333.4},0).wait(1).to({x:366.7},0).wait(1).to({x:400},0).wait(1).to({x:433.4},0).wait(1).to({x:466.7},0).wait(1).to({x:500},0).wait(1).to({x:533.4},0).wait(1).to({x:566.7},0).wait(1).to({x:600},0).wait(1).to({x:633.4},0).wait(1).to({x:666.7},0).wait(1).to({x:700},0).wait(1).to({x:733.4},0).wait(1).to({x:766.7},0).wait(1).to({x:800},0).wait(1).to({x:833.4},0).wait(1).to({x:866.7},0).wait(1).to({x:900},0).wait(1).to({x:933.4},0).wait(1).to({x:966.7},0).wait(1).to({x:1000},0).wait(2));

	// bg
	this.instance_3 = new lib.curtain_3_mc();
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(19).to({_off:false},0).wait(9).to({_off:true},1).wait(31));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-1000,0,3200,600);
p.frameBounds = [rect, rect, new cjs.Rectangle(-944.4,0,3088.9,600), new cjs.Rectangle(-888.9,0,2977.8,600), new cjs.Rectangle(-833.3,0,2866.7,600), new cjs.Rectangle(-777.7,0,2755.5,600), new cjs.Rectangle(-722.2,0,2644.4,600), new cjs.Rectangle(-666.6,0,2533.3,600), new cjs.Rectangle(-611.1,0,2422.2,600), new cjs.Rectangle(-555.5,0,2311.1,600), new cjs.Rectangle(-500,0,2200,600), new cjs.Rectangle(-444.4,0,2088.9,600), new cjs.Rectangle(-388.9,0,1977.8,600), new cjs.Rectangle(-333.3,0,1866.7,600), new cjs.Rectangle(-277.7,0,1755.5,600), new cjs.Rectangle(-222.2,0,1644.5,600), new cjs.Rectangle(-166.6,0,1533.3,600), new cjs.Rectangle(-111.1,0,1422.2,600), new cjs.Rectangle(-55.5,0,1311.1,600), rect=new cjs.Rectangle(0,0,1200,600), rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-33.3,0,1266.7,600), new cjs.Rectangle(-66.6,0,1333.3,600), new cjs.Rectangle(-100,0,1400,600), new cjs.Rectangle(-133.3,0,1466.7,600), new cjs.Rectangle(-166.6,0,1533.3,600), new cjs.Rectangle(-200,0,1600,600), new cjs.Rectangle(-233.3,0,1666.7,600), new cjs.Rectangle(-266.6,0,1733.3,600), new cjs.Rectangle(-300,0,1800,600), new cjs.Rectangle(-333.3,0,1866.7,600), new cjs.Rectangle(-366.6,0,1933.3,600), new cjs.Rectangle(-400,0,2000,600), new cjs.Rectangle(-433.3,0,2066.7,600), new cjs.Rectangle(-466.6,0,2133.3,600), new cjs.Rectangle(-500,0,2200,600), new cjs.Rectangle(-533.3,0,2266.7,600), new cjs.Rectangle(-566.6,0,2333.3,600), new cjs.Rectangle(-600,0,2400,600), new cjs.Rectangle(-633.3,0,2466.7,600), new cjs.Rectangle(-666.6,0,2533.3,600), new cjs.Rectangle(-700,0,2600,600), new cjs.Rectangle(-733.3,0,2666.7,600), new cjs.Rectangle(-766.6,0,2733.3,600), new cjs.Rectangle(-800,0,2800,600), new cjs.Rectangle(-833.3,0,2866.7,600), new cjs.Rectangle(-866.6,0,2933.3,600), new cjs.Rectangle(-900,0,3000,600), new cjs.Rectangle(-933.3,0,3066.7,600), new cjs.Rectangle(-966.6,0,3133.3,600), rect=new cjs.Rectangle(-1000,0,3200,600), rect];


(lib.copyright_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(1));

	// animation
	this.instance = new lib.copyright_3_mc();
	this.instance.setTransform(-200,200,0.6,0.6);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:1,scaleY:1,x:0,y:0,alpha:1},9,cjs.Ease.get(-1)).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-350,110,300,180);
p.frameBounds = [rect, new cjs.Rectangle(-348.7,106.8,302.5,181.5), new cjs.Rectangle(-345,97.1,309.9,186), new cjs.Rectangle(-338.9,81.1,322.2,193.4), new cjs.Rectangle(-330.2,58.6,339.5,203.7), new cjs.Rectangle(-319,29.7,361.7,217.1), new cjs.Rectangle(-305.5,-5.5,388.9,233.4), new cjs.Rectangle(-289.4,-47.2,421,252.6), new cjs.Rectangle(-270.9,-95.4,458,274.8), new cjs.Rectangle(-250,-150,500,300)];


(lib.radio_button_1_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.radio_button_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// text
	this.instance = new lib.title_filter_3_mc();
	this.instance.setTransform(15.5,-20,1,1,0,0,0,0.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A3aDHIAAmNMAu1AAAIAAGNg");
	this.shape.setTransform(130,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,40);
p.frameBounds = [rect];


(lib.radio_button_1_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.radio_button_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// text
	this.instance = new lib.title_filter_2_mc();
	this.instance.setTransform(15.5,-20,1,1,0,0,0,0.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A3aDHIAAmNMAu1AAAIAAGNg");
	this.shape.setTransform(130,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,40.5);
p.frameBounds = [rect];


(lib.radio_button_1_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.radio_button_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// text
	this.instance = new lib.title_filter_1_mc();
	this.instance.setTransform(15.5,-20,1,1,0,0,0,0.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A3aDHIAAmNMAu1AAAIAAGNg");
	this.shape.setTransform(130,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,40);
p.frameBounds = [rect];


(lib.radio_button_1_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.radio_button_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// text
	this.instance = new lib.title_filter_0_mc();
	this.instance.setTransform(15.5,-20,1,1,0,0,0,0.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("A3aDHIAAmNMAu1AAAIAAGNg");
	this.shape.setTransform(130,0);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,40);
p.frameBounds = [rect];


(lib.photoflash_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// photoflash
	this.photoflash_mc = new lib.photoflash_3_mc();
	this.photoflash_mc.setTransform(400,-150);
	this.photoflash_mc.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.photoflash_mc).wait(1));

	// area
	this.area_mc = new lib.photoflash_4_mc();
	this.area_mc.setTransform(620,420);

	this.timeline.addTween(cjs.Tween.get(this.area_mc).wait(1));

	// whiteBackground
	this.whiteBackground_mc = new lib.photoflash_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.whiteBackground_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-237,1200,837);
p.frameBounds = [rect];


(lib.photoflash_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2018 edapskov v 1.1
		*/
		this.gotoAndStop(0);
		this.mouseEnabled = false;
		this.mouseChildren = false;
		/*
		
		*/
		this.body_mc.gotoAndStop(0);
		var _photoflash_mc = this.body_mc.photoflash_mc;
		_photoflash_mc.gotoAndStop(0);
		_photoflash_mc.visible = false;
		var _area_mc = this.body_mc.area_mc;
		_area_mc.gotoAndStop(0);
		var _area_bounds_obj = _area_mc.getBounds();
		_area_mc.visible = false;
		var _whiteBackground_mc = this.body_mc.whiteBackground_mc;
		_whiteBackground_mc.gotoAndStop(0);
		_whiteBackground_mc.visible = false;
		/*
		константы
		*/
		var _INTERVAL = 30;
		/*
		переменные
		*/
		var _currentUpdate_num = 0;
		var _totalUpdates_num = 50;
		var _interval_id = setInterval(_updateFunc, _INTERVAL);
		/*
		обновляем эффект
		*/
		function _updateFunc()
		{
			/*
			
			*/
			var randomScale_num = 1;
			/*
			
			*/
			try
			{
				/*
				
				*/
				_currentUpdate_num++;
				/*
				
				*/
				if (_currentUpdate_num == 1)
				{
					randomScale_num = Math.random() * (1 - 0.3) + 0.7;
					_photoflash_mc.scaleX = randomScale_num;
					_photoflash_mc.scaleY = randomScale_num;
					_photoflash_mc.x = _area_mc.x + (Math.random() * _area_bounds_obj.width);
					_photoflash_mc.y = _area_mc.y + (Math.random() * _area_bounds_obj.height);
					_photoflash_mc.rotation = 360 * Math.random();
					_photoflash_mc.visible = true;
					_photoflash_mc.gotoAndPlay(0);
				}
				else if (_currentUpdate_num == 4)
				{
					_whiteBackground_mc.visible = true;
				}
				else if (_currentUpdate_num == 6)
				{
					_photoflash_mc.visible = false;
					_whiteBackground_mc.visible = false;
				}
				else if (_currentUpdate_num >= _totalUpdates_num)
				{
					_totalUpdates_num = Math.round(Math.random() * 20) + 30;
					_currentUpdate_num = 0;
				}
			}
			catch(event)
			{
				clearInterval(_interval_id);
				console.log(event);
			}
			finally
			{
				
			}
		};
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.photoflash_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-237,1200,837);
p.frameBounds = [rect];


(lib.output_numbers_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// chars
	this.char_2 = new lib.output_numbers_3_mc();
	this.char_2.setTransform(26,0);

	this.char_1 = new lib.output_numbers_3_mc();

	this.char_0 = new lib.output_numbers_3_mc();
	this.char_0.setTransform(-26,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.char_0},{t:this.char_1},{t:this.char_2}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-20,92,40);
p.frameBounds = [rect];


(lib.output_numbers_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2017 edapskov v 3.0
		*/
		createjs.EventDispatcher.initialize(this);
		/*
		
		*/
		this.gotoAndStop(0);
		this.chars_mc.gotoAndStop(0);
		/*
		
		*/
		var _INTERVAL = 100;
		/*
		
		*/
		var _that = this;
		var _value_num = 0;
		var _value_str = "0";
		var _startValue_num = 0;
		var _finalValue_num = 0;
		var _duration_num = 0;
		var _partValue_num = 0;
		var _maxChars_num = Number(this.chars_mc.numChildren);
		var _idInterval;
		/*
		
		*/
		_updateValueFunc();
		/*
		
		*/
		this.setValueFunc = function(value_num)
		{
			/*
			
			*/
			if(value_num === undefined)
			{
				value_num = 0;
			}
			else
			{
				value_num = Number(value_num);
			}
			/*
			
			*/
			_value_num = value_num;
			/*
			
			*/
			_updateValueFunc();
		}
		/*
		
		*/
		this.setAnimatedValueFunc = function(startValue_num, finalValue_num, duration_num, delay_num)
		{
			/*
			
			*/
			if(startValue_num === undefined)
			{
				startValue_num = 0;
			}
			else
			{
				startValue_num = Number(startValue_num);
			}
			/*
			
			*/
			if(finalValue_num === undefined)
			{
				finalValue_num = 0;
			}
			else
			{
				finalValue_num = Number(finalValue_num);
			}
			/*
			
			*/
			if(duration_num === undefined)
			{
				duration_num = 1;
			}
			else
			{
				duration_num = Number(duration_num);
			}
			/*
			
			*/
			if(delay_num === undefined)
			{
				delay_num = 0;
			}
			else
			{
				delay_num = Number(delay_num);
			}
			/*
			
			*/
			_value_num = startValue_num;
			_startValue_num = startValue_num;
			_finalValue_num = finalValue_num;
			_duration_num = duration_num;
			/*
			
			*/
			if(delay_num > 0)
			{
				setTimeout(_onStartIntervalFunc, delay_num * 1000);
			}
			else
			{
				_onStartIntervalFunc();
			}
		}
		/*
		
		*/
		function _onStartIntervalFunc()
		{
			var tick_num = (_duration_num * 1000) / _INTERVAL;
			_partValue_num = Math.ceil((_finalValue_num - _startValue_num) / tick_num);
			_idInterval = setInterval(_onTickIntervalFunc, _INTERVAL);
		}
		/*
		
		*/
		function _onTickIntervalFunc()
		{
			/*
			
			*/
			_value_num += _partValue_num;
			/*
			
			*/
			if(_value_num > _finalValue_num)
			{
				/*
				
				*/
				_value_num = _finalValue_num;
				/*
				
				*/
				clearInterval(_idInterval);
				/*
				
				*/
				var user_event = new createjs.Event("completed_animation");
				user_event.numberValue = _value_num;
				_that.dispatchEvent(user_event);
			}
			/*
			
			*/
			_updateValueFunc();
		}
		/*
		
		*/
		function _updateValueFunc()
		{
			/*
			
			*/
			_value_str = _value_num.toString();
			_value_str = String(_value_str).trim();
			/*
			
			*/
			if(_value_str.length > _maxChars_num)
			{
				_value_str = _value_str.substr(0, _maxChars_num);
			}
			/*
			
			*/
			var i = _maxChars_num - 1;
			var j = _value_str.length - 1;
			var char_mc;
			while(i >= 0)
			{
				/*
				
				*/
				if(_that.chars_mc["char_" + i])
				{
					/*
					
					*/
					char_mc = _that.chars_mc["char_" + i];
					char_mc.name = "char_" + i;
					/*
					
					*/
					if(j >= 0)
					{
						char_mc.visible = true;
						char_mc.gotoAndStop(parseInt(_value_str.charAt(j)));
					}
					else
					{
						char_mc.visible = false;
						char_mc.gotoAndStop(0);
					}
				}
				/*
				
				*/
				i--;
				j--;
			}
		}
		/*
		
		*/
		function _getNumberValueFunc()
		{
			/*
			
			*/
			var result_num = parseInt(_value_str);
			/*
			
			*/
			if(isNaN(result_num))
			{
				result_num = 0;
			}
			/*
			
			*/
			return result_num;
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// text
	this.chars_mc = new lib.output_numbers_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.chars_mc).wait(1));

	// bg
	this.instance = new lib.indicator_part_5_mc();
	this.instance.setTransform(60,0,0.899,0.9);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-46,-20,124,40);
p.frameBounds = [rect];


(lib.gravity_explosion_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// container
	this.example_mc = new lib.ParticleGravityExplosionMC();

	this.timeline.addTween(cjs.Tween.get(this.example_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-18,-18,36,36);
p.frameBounds = [rect];


(lib.blinking_light_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.blinking_light_1_mc();
	this.instance.alpha = 0.5;

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.63,scaleY:0.62,alpha:0.012},29).wait(20).to({scaleY:0.63},0).to({scaleX:1,scaleY:1,alpha:0.5},40).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-35.1,80,70.3);
p.frameBounds = [rect, new cjs.Rectangle(-39.5,-34.6,79,69.4), new cjs.Rectangle(-38.9,-34.2,77.9,68.5), new cjs.Rectangle(-38.4,-33.7,76.9,67.6), new cjs.Rectangle(-37.9,-33.3,75.9,66.7), new cjs.Rectangle(-37.4,-32.8,74.8,65.7), new cjs.Rectangle(-36.9,-32.3,73.8,64.8), new cjs.Rectangle(-36.4,-31.9,72.8,63.9), new cjs.Rectangle(-35.8,-31.4,71.7,63), new cjs.Rectangle(-35.3,-31,70.7,62.1), new cjs.Rectangle(-34.8,-30.5,69.7,61.2), new cjs.Rectangle(-34.3,-30.1,68.6,60.3), new cjs.Rectangle(-33.8,-29.6,67.6,59.4), new cjs.Rectangle(-33.3,-29.2,66.6,58.5), new cjs.Rectangle(-32.7,-28.7,65.5,57.5), new cjs.Rectangle(-32.2,-28.3,64.5,56.6), new cjs.Rectangle(-31.7,-27.8,63.4,55.7), new cjs.Rectangle(-31.2,-27.4,62.4,54.8), new cjs.Rectangle(-30.7,-26.9,61.4,53.9), new cjs.Rectangle(-30.1,-26.5,60.3,53), new cjs.Rectangle(-29.6,-26,59.3,52.1), new cjs.Rectangle(-29.1,-25.6,58.3,51.2), new cjs.Rectangle(-28.6,-25.1,57.2,50.3), new cjs.Rectangle(-28.1,-24.7,56.2,49.3), new cjs.Rectangle(-27.6,-24.2,55.2,48.4), new cjs.Rectangle(-27,-23.8,54.1,47.5), new cjs.Rectangle(-26.5,-23.3,53.1,46.6), new cjs.Rectangle(-26,-22.8,52.1,45.7), new cjs.Rectangle(-25.5,-22.4,51,44.8), rect=new cjs.Rectangle(-25,-21.9,50,43.8), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-25,-21.9,50,43.9), new cjs.Rectangle(-25.3,-22.2,50.7,44.6), new cjs.Rectangle(-25.7,-22.6,51.5,45.2), new cjs.Rectangle(-26.1,-22.9,52.2,45.8), new cjs.Rectangle(-26.5,-23.2,53,46.6), new cjs.Rectangle(-26.8,-23.6,53.7,47.2), new cjs.Rectangle(-27.2,-23.9,54.5,47.8), new cjs.Rectangle(-27.6,-24.2,55.2,48.5), new cjs.Rectangle(-28,-24.5,56,49.2), new cjs.Rectangle(-28.3,-24.9,56.7,49.8), new cjs.Rectangle(-28.7,-25.2,57.5,50.5), new cjs.Rectangle(-29.1,-25.5,58.2,51.2), new cjs.Rectangle(-29.5,-25.9,59,51.8), new cjs.Rectangle(-29.8,-26.2,59.7,52.5), new cjs.Rectangle(-30.2,-26.5,60.5,53.2), new cjs.Rectangle(-30.6,-26.8,61.2,53.8), new cjs.Rectangle(-31,-27.2,62,54.5), new cjs.Rectangle(-31.3,-27.5,62.7,55.1), new cjs.Rectangle(-31.7,-27.8,63.5,55.8), new cjs.Rectangle(-32.1,-28.2,64.2,56.5), new cjs.Rectangle(-32.5,-28.5,65,57.1), new cjs.Rectangle(-32.8,-28.8,65.7,57.8), new cjs.Rectangle(-33.2,-29.1,66.5,58.4), new cjs.Rectangle(-33.6,-29.5,67.2,59.1), new cjs.Rectangle(-34,-29.8,68,59.8), new cjs.Rectangle(-34.3,-30.1,68.7,60.4), new cjs.Rectangle(-34.7,-30.5,69.5,61.1), new cjs.Rectangle(-35.1,-30.8,70.2,61.7), new cjs.Rectangle(-35.5,-31.1,71,62.4), new cjs.Rectangle(-35.8,-31.5,71.7,63), new cjs.Rectangle(-36.2,-31.8,72.5,63.7), new cjs.Rectangle(-36.6,-32.1,73.2,64.4), new cjs.Rectangle(-37,-32.4,74,65), new cjs.Rectangle(-37.3,-32.8,74.7,65.7), new cjs.Rectangle(-37.7,-33.1,75.5,66.3), new cjs.Rectangle(-38.1,-33.4,76.2,67), new cjs.Rectangle(-38.5,-33.8,77,67.7), new cjs.Rectangle(-38.8,-34.1,77.7,68.3), new cjs.Rectangle(-39.2,-34.4,78.5,69), new cjs.Rectangle(-39.6,-34.7,79.2,69.6), new cjs.Rectangle(-40,-35.1,80,70.3)];


(lib.TrackMove = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_29 = function() {
		this.parent.removeChild(this);
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(29).call(this.frame_29).wait(1));

	// animation
	this.instance = new lib.track_move_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.5,scaleY:0.5},29).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect, new cjs.Rectangle(-49.1,-49.1,98.3,98.3), new cjs.Rectangle(-48.2,-48.2,96.6,96.6), new cjs.Rectangle(-47.4,-47.4,94.9,94.9), new cjs.Rectangle(-46.5,-46.5,93.1,93.1), new cjs.Rectangle(-45.6,-45.6,91.4,91.4), new cjs.Rectangle(-44.8,-44.8,89.7,89.7), new cjs.Rectangle(-43.9,-43.9,88,88), new cjs.Rectangle(-43.1,-43.1,86.2,86.2), new cjs.Rectangle(-42.2,-42.2,84.5,84.5), new cjs.Rectangle(-41.3,-41.3,82.8,82.8), new cjs.Rectangle(-40.5,-40.5,81.1,81.1), new cjs.Rectangle(-39.6,-39.6,79.3,79.3), new cjs.Rectangle(-38.7,-38.7,77.6,77.6), new cjs.Rectangle(-37.9,-37.9,75.9,75.9), new cjs.Rectangle(-37,-37,74.2,74.2), new cjs.Rectangle(-36.2,-36.2,72.4,72.4), new cjs.Rectangle(-35.3,-35.3,70.7,70.7), new cjs.Rectangle(-34.4,-34.4,69,69), new cjs.Rectangle(-33.6,-33.6,67.3,67.3), new cjs.Rectangle(-32.7,-32.7,65.5,65.5), new cjs.Rectangle(-31.8,-31.8,63.8,63.8), new cjs.Rectangle(-31,-31,62.1,62.1), new cjs.Rectangle(-30.1,-30.1,60.4,60.4), new cjs.Rectangle(-29.3,-29.3,58.6,58.6), new cjs.Rectangle(-28.4,-28.4,56.9,56.9), new cjs.Rectangle(-27.5,-27.5,55.2,55.2), new cjs.Rectangle(-26.7,-26.7,53.5,53.5), new cjs.Rectangle(-25.8,-25.8,51.7,51.7), new cjs.Rectangle(-25,-25,50,50)];


(lib.sound_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.sound_4_mc();
	this.instance.setTransform(7,0,0.4,0.4);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.sound_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.sound_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.sound_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({rotation:-10},5).to({rotation:10},10).to({rotation:0},5).wait(51));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-69.5,-69.5,139,139), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-59.9,-59.9,120,120), new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-69.5,-69.5,139,139), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-62,-62,124.1,124.1), rect=new cjs.Rectangle(-60,-60,120,120), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.sound_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.sound_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({rotation:-10},5).to({rotation:10},10).to({rotation:0},5).wait(51));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-69.5,-69.5,139,139), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-59.9,-59.9,120,120), new cjs.Rectangle(-62,-62,124.1,124.1), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-69.5,-69.5,139,139), new cjs.Rectangle(-67.7,-67.7,135.5,135.5), new cjs.Rectangle(-65.9,-65.9,131.9,131.9), new cjs.Rectangle(-64,-64,128.1,128.1), new cjs.Rectangle(-62,-62,124.1,124.1), rect=new cjs.Rectangle(-60,-60,120,120), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.remove_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.remove_1_mc();
	this.instance.setTransform(0,0,0.875,0.875);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1,scaleY:1},0).wait(1).to({scaleX:0.88,scaleY:0.88,alpha:0.801},0).wait(1).to({scaleX:1,scaleY:1,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-35,-35,70,70);
p.frameBounds = [rect, new cjs.Rectangle(-40,-40,80,80), new cjs.Rectangle(-35,-35,70,70), new cjs.Rectangle(-40,-40,80,80)];


(lib.play_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.play_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(59).to({x:5},5).to({x:-5},10).to({x:0},5).wait(1));

	// bg
	this.instance_1 = new lib.bg_large_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(59).to({scaleX:1.05,scaleY:1.05},5).to({scaleX:1,scaleY:1},10).wait(6));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-96,-96,192,192), new cjs.Rectangle(-96.9,-96.9,194,194), new cjs.Rectangle(-97.9,-97.9,196,196), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-100,-100,200,200), new cjs.Rectangle(-99.4,-99.4,199,199), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-98.4,-98.4,197,197), new cjs.Rectangle(-97.9,-97.9,196,196), new cjs.Rectangle(-97.4,-97.4,195,195), new cjs.Rectangle(-96.9,-96.9,194,194), new cjs.Rectangle(-97,-96.4,193.6,193), new cjs.Rectangle(-98,-95.9,194.1,192), new cjs.Rectangle(-99,-95.4,194.6,191), new cjs.Rectangle(-100,-95,195,190), new cjs.Rectangle(-99,-95,194,190), new cjs.Rectangle(-98,-95,193,190), new cjs.Rectangle(-97,-95,192,190), new cjs.Rectangle(-96,-95,191,190), new cjs.Rectangle(-95,-95,190,190)];


(lib.photo_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.photo_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.bg_large_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.next_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.next_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({scaleX:1.05,scaleY:1.05},5).to({scaleX:1,scaleY:1},10).wait(6));

	// bg
	this.instance_1 = new lib.bg_large_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(34).to({scaleX:1.05,scaleY:1.05},5).to({scaleX:1,scaleY:1},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-96,-96,192,192), new cjs.Rectangle(-96.9,-96.9,194,194), new cjs.Rectangle(-97.9,-97.9,196,196), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-100,-100,200,200), new cjs.Rectangle(-99.4,-99.4,199,199), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-98.4,-98.4,197,197), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-100,-100,200,200), new cjs.Rectangle(-99.4,-99.4,199,199), new cjs.Rectangle(-98.9,-98.9,198,198), new cjs.Rectangle(-98.4,-98.4,197,197), new cjs.Rectangle(-97.9,-97.9,196,196), new cjs.Rectangle(-97.4,-97.4,195,195), new cjs.Rectangle(-96.9,-96.9,194,194), new cjs.Rectangle(-96.4,-96.4,193,193), new cjs.Rectangle(-95.9,-95.9,192,192), new cjs.Rectangle(-95.4,-95.4,191,191), new cjs.Rectangle(-95,-95,190,190)];


(lib.more_games_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Layer 1
	this.instance = new lib.more_games_7_mc();
	this.instance.setTransform(97.9,45,2.363,2.363,0,0,0,3.5,3.9);

	this.instance_1 = new lib.more_games_7_mc();
	this.instance_1.setTransform(127.2,56.6,1.553,1.553,0,0,0,3.5,3.9);

	this.instance_2 = new lib.more_games_7_mc();
	this.instance_2.setTransform(117.9,50.5,2.363,2.363,0,0,0,3.5,3.9);

	this.instance_3 = new lib.more_games_7_mc();
	this.instance_3.setTransform(26.9,80,2.363,2.363,0,0,0,3.5,3.9);

	this.instance_4 = new lib.more_games_7_mc();
	this.instance_4.setTransform(56.4,108.1,2.363,2.363,0,0,0,3.5,3.9);

	this.instance_5 = new lib.more_games_7_mc();
	this.instance_5.setTransform(71.4,113.1,2.363,2.363,0,0,0,3.5,3.9);

	this.instance_6 = new lib.more_games_11_mc();
	this.instance_6.setTransform(94.6,90.6,0.964,0.964,-15,0,0,22.1,10);

	this.instance_7 = new lib.more_games_13_mc();
	this.instance_7.setTransform(16,64.1,0.987,0.987,60,0,0,11.8,12);

	this.instance_8 = new lib.more_games_13_mc();
	this.instance_8.setTransform(64,100.6,1.051,1.051,0,0,0,11.9,11.9);

	this.instance_9 = new lib.more_games_12_img();
	this.instance_9.setTransform(10.7,37.7);

	this.instance_10 = new lib.more_games_14_mc();
	this.instance_10.setTransform(82,109.1,0.929,0.929,180,0,0,8.3,13.3);

	this.instance_11 = new lib.more_games_9_mc();
	this.instance_11.setTransform(79.8,80.3,1,1,0,0,0,41.1,30);

	this.instance_12 = new lib.more_games_15_mc();
	this.instance_12.setTransform(81.5,45.2,2.743,2.743,0,0,0,3.8,3.8);

	this.instance_13 = new lib.more_games_14_mc();
	this.instance_13.setTransform(53.4,48.6,1.196,1.196,150,0,0,8.3,13.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4},{t:this.instance_3},{t:this.instance_2},{t:this.instance_1},{t:this.instance}]}).wait(1));

	// Слой 3
	this.instance_14 = new lib.more_games_11_img();
	this.instance_14.setTransform(95,33.3,0.897,0.897,-30);

	this.timeline.addTween(cjs.Tween.get(this.instance_14).wait(1));

	// Слой 2
	this.instance_15 = new lib.more_games_4_img();
	this.instance_15.setTransform(26.4,5.4,0.339,0.339,-15);

	this.instance_16 = new lib.more_games_5_img();
	this.instance_16.setTransform(98.4,5.1,0.239,0.239,30);

	this.instance_17 = new lib.more_games_2_img();
	this.instance_17.setTransform(107,0,0.529,0.529,15);

	this.instance_18 = new lib.more_games_3_img();
	this.instance_18.setTransform(44.2,4.7,0.316,0.316);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_18},{t:this.instance_17},{t:this.instance_16},{t:this.instance_15}]}).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,150.7,122.4);
p.frameBounds = [rect];


(lib.more_games_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.more_games_12_mc();
	this.instance.setTransform(-4.8,-46.8,0.322,0.322,0,0,0,25,25);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(41).to({_off:false},0).to({regX:24.9,regY:24.9,scaleX:0.91,scaleY:0.91,y:-46.9},3).to({regX:25,regY:25,scaleX:0.32,scaleY:0.32,y:-46.8},4).to({_off:true},1).wait(17).to({_off:false},0).to({regX:24.9,regY:24.9,scaleX:0.91,scaleY:0.91,y:-46.9},3).to({regX:25,regY:25,scaleX:0.32,scaleY:0.32,y:-46.8},4).to({_off:true},1).wait(32));

	// animation
	this.instance_1 = new lib.more_games_12_mc();
	this.instance_1.setTransform(-4.8,25.2,0.322,0.322,0,0,0,25,25);
	this.instance_1._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(36).to({_off:false},0).to({regX:24.9,regY:24.9,scaleX:0.91,scaleY:0.91,y:25.1},3).to({regX:25,regY:25,scaleX:0.32,scaleY:0.32,y:25.2},4).to({_off:true},1).wait(17).to({_off:false},0).to({regX:24.9,regY:24.9,scaleX:0.91,scaleY:0.91,y:25.1},3).to({regX:25,regY:25,scaleX:0.32,scaleY:0.32,y:25.2},4).to({_off:true},1).wait(37));

	// animation
	this.instance_2 = new lib.more_games_12_mc();
	this.instance_2.setTransform(-45.1,-28.6,0.418,0.418,0,0,0,25,25);
	this.instance_2._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(32).to({_off:false},0).to({regX:24.9,scaleX:1.18,scaleY:1.18},3).to({regX:25,scaleX:0.42,scaleY:0.42},4).to({_off:true},1).wait(17).to({_off:false},0).to({regX:24.9,scaleX:1.18,scaleY:1.18},3).to({regX:25,scaleX:0.42,scaleY:0.42},4).to({_off:true},1).wait(41));

	// animation
	this.instance_3 = new lib.more_games_12_mc();
	this.instance_3.setTransform(17.9,11.3,0.418,0.418,0,0,0,25,25);
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(25).to({_off:false},0).to({regX:24.9,scaleX:1.18,scaleY:1.18},3).to({regX:25,scaleX:0.42,scaleY:0.42},4).to({_off:true},1).wait(17).to({_off:false},0).to({regX:24.9,scaleX:1.18,scaleY:1.18},3).to({regX:25,scaleX:0.42,scaleY:0.42},4).to({_off:true},1).wait(48));

	// animation
	this.instance_4 = new lib.more_games_8_mc();
	this.instance_4.setTransform(38.3,-2.7,1,1,-105,0,0,24.9,33.9);
	this.instance_4._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_4).wait(19).to({_off:false},0).to({rotation:0,x:62.7,y:23.2},11,cjs.Ease.get(1)).wait(54).to({scaleX:0.69,scaleY:0.69,rotation:-105,x:34.8,y:7.2},12,cjs.Ease.get(-1)).to({_off:true},2).wait(8));

	// animation
	this.instance_5 = new lib.more_games_5_mc();
	this.instance_5.setTransform(0.2,-6.5,1.074,0.924,0,0,0,67.1,57.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_5).wait(9).to({regX:67.2,scaleX:0.96,scaleY:0.83,y:-5},4,cjs.Ease.get(-1)).to({scaleX:1,scaleY:0.57,y:-25.8},2).to({regX:67.1,scaleX:1.07,scaleY:0.07,y:-58.5},4).to({_off:true},1).wait(72).to({_off:false},0).to({scaleY:0.92,y:-6.5},7).to({y:-4.5},2).to({y:-6.5},2).wait(3));

	// animation
	this.instance_6 = new lib.more_games_3_mc();
	this.instance_6.setTransform(0.3,21.9,1.074,1.074,0,0,0,67.2,47.6);

	this.timeline.addTween(cjs.Tween.get(this.instance_6).wait(9).to({scaleX:0.96,scaleY:0.96,x:0.2,y:20.3},4,cjs.Ease.get(-1)).to({scaleX:1.07,scaleY:1.07,x:0.3,y:21.9},4,cjs.Ease.get(1)).wait(82).to({y:23.9},2).to({y:21.9},2).wait(3));

	// animation
	this.instance_7 = new lib.more_games_4_mc();
	this.instance_7.setTransform(3,2.2,0.815,0.685,0,0,0,75.3,61.2);
	this.instance_7._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_7).wait(13).to({_off:false},0).to({scaleX:1,scaleY:0.84,x:3.5,y:-3.3},6).to({scaleY:1.09,y:-18.8},6,cjs.Ease.get(1)).to({scaleY:1,y:-13.3},2).wait(58).to({scaleY:0.88,y:-5.7},6).to({regX:75.4,scaleX:0.91,scaleY:0.79,y:1.4},7).to({_off:true},1).wait(7));

	// animation
	this.instance_8 = new lib.more_games_2_mc();
	this.instance_8.setTransform(0.3,6.9,1.074,1.074,0,0,0,67.2,61.5);

	this.timeline.addTween(cjs.Tween.get(this.instance_8).wait(9).to({scaleX:0.96,scaleY:0.96,x:0.2},4,cjs.Ease.get(-1)).to({scaleX:1.07,scaleY:1.07,x:0.3},4,cjs.Ease.get(1)).wait(82).to({y:8.9},2).to({y:6.9},2).wait(3));

	// animation
	this.instance_9 = new lib.more_games_6_mc();
	this.instance_9.setTransform(0.2,-61.5,1.074,0.039,0,180,0,67.1,57.5);
	this.instance_9._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_9).wait(20).to({_off:false},0).to({regY:57.1,scaleY:0.29,y:-72.8},5).wait(60).to({regY:57.5,scaleY:0.04,y:-61.5},6,cjs.Ease.get(-1)).to({_off:true},1).wait(14));

	// graph
	this.instance_10 = new lib.more_games_10_mc();
	this.instance_10.setTransform(2.2,16.2);

	this.timeline.addTween(cjs.Tween.get(this.instance_10).wait(106));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-72.3,-59.4,145,139.6);
p.frameBounds = [rect, rect=new cjs.Rectangle(-72.2,-59.3,144.9,139.5), rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-72.3,-59.4,145,139.6), new cjs.Rectangle(-71.8,-58.9,144,139.1), new cjs.Rectangle(-70.3,-57.6,142.4,137.8), new cjs.Rectangle(-68,-55.4,140.1,135.6), new cjs.Rectangle(-67.6,-52.3,139.7,132.6), new cjs.Rectangle(-68,-55.5,140.1,135.7), new cjs.Rectangle(-70.4,-58.6,142.5,138.9), new cjs.Rectangle(-71.8,-59.5,144,139.7), new cjs.Rectangle(-72.3,-60.3,146.5,140.6), new cjs.Rectangle(-72.2,-61.3,148.7,141.6), new cjs.Rectangle(-72.2,-62.2,151.1,142.5), new cjs.Rectangle(-72.2,-64.6,151.1,144.8), new cjs.Rectangle(-72.2,-71.8,158.9,152), new cjs.Rectangle(-72.2,-77.7,164.1,158), new cjs.Rectangle(-72.2,-83.3,166.4,163.6), new cjs.Rectangle(-72.2,-89.6,166.5,169.9), new cjs.Rectangle(-72.2,-96,165.6,176.2), new cjs.Rectangle(-72.2,-95.9,164.1,176.2), new cjs.Rectangle(-72.2,-95.9,162.5,176.2), new cjs.Rectangle(-72.2,-95.9,161.1,176.2), new cjs.Rectangle(-72.2,-95.9,160.2,176.2), rect=new cjs.Rectangle(-72.2,-95.9,160,176.2), rect, rect, rect, rect, new cjs.Rectangle(-74.5,-95.9,162.3,176.2), rect=new cjs.Rectangle(-72.2,-95.9,160,176.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-74.5,-95.9,162.3,176.2), rect=new cjs.Rectangle(-72.2,-95.9,160,176.2), rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-72.3,-96,160.1,176.2), new cjs.Rectangle(-72.2,-95.1,160.6,175.4), new cjs.Rectangle(-72.2,-92.5,161.4,172.7), new cjs.Rectangle(-72.2,-88.1,162.1,168.3), new cjs.Rectangle(-72.2,-82,162.5,162.3), new cjs.Rectangle(-72.2,-74.2,162.4,154.4), new cjs.Rectangle(-72.2,-64.6,161.3,144.8), new cjs.Rectangle(-72.2,-62.2,158.6,142.5), new cjs.Rectangle(-72.2,-61.8,153.8,142), new cjs.Rectangle(-72.2,-61.4,148,141.6), new cjs.Rectangle(-72.2,-61,147.1,141.2), new cjs.Rectangle(-72.2,-60.6,146,140.8), new cjs.Rectangle(-72.2,-60.2,145,140.4), new cjs.Rectangle(-72.2,-59.8,144.9,140), new cjs.Rectangle(-72.3,-59.4,145,139.6), new cjs.Rectangle(-72.2,-58.3,144.9,138.5), new cjs.Rectangle(-72.3,-57.4,145,137.6), new cjs.Rectangle(-72.2,-58.3,144.9,138.6), rect=new cjs.Rectangle(-72.3,-59.4,145,139.6), rect, rect];


(lib.logo_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("Ak2F3QgagPgdgZIABAAQh0hjg1hFIgFgIIgCgBIgKgOIgBgCQgpAyhWBFQgWASgTALQgNAHgNgFQgWgGgZgLQhmgyg0gnQg7gvgmg1QgWgfgNggQgPgggEgiQgLhiA/g0QAnghA2gGQAdgEAaAEQAbgJAfgDQAjgEAjADQAWACAVAFQAjgZA0gGIAAAAIACAAIAKgBIACAAIADAAQAeg8A+gcQA/geBHAKQBSANAyAuQAkAgAZA2QAmgsAsgVIAAAAQA+gfBPANQBIAKAzAvQAPAOAMAPQAwAJAdAbQAXAVAQAiQAYgcAdgOQAegOAlABIgDgHIgCgNIAAgBIAAgBIgBgDIAAgBQgGg2AigcQAWgSAdgEQAhgDAZANQASAJAPASQAKgWAQgMIgBAAQAWgTAhgDQAdgEAZANQApATAGA2IAAADIABAOIAAAFIAHgIIA/gsIADgBIACgBIAIgDQA4gXA6ANQAxAJAjAkQAYAYARAlIAFAKIAAADQAKAZAGAcIAAABIACAPIAAAAQAEAlgEAqIgBALQgJBIgiBNQgeBDhLBnQgSAagTASQgLALgPgBQgaAAgfgGIAAAAQh+gXhDgcQhOghg5gvQgigdgZggIgaAVIgBAAIAEAIQABAFgKADQgIACgLgBQgqAZhDAeQgXAKgSAFQgMADgKgGQgRgKgTgQQgogjgcgcQgFAGgFACQgRAGgQAEQgiAhgoAfIgBAAIgBABQhGAyiJA9QgiAPgeAIIgLACQgMAAgLgHg");

	// animation
	this.instance = new lib.beam_light_0_mc();
	this.instance.setTransform(-220,0,1,1,30);

	this.instance.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(59).to({regX:-0.1,regY:0.1,scaleX:0.53,scaleY:0.53,x:-200.1},0).to({regX:0,regY:0,scaleX:1,scaleY:1,rotation:29.9,x:0},15).to({regX:0.1,regY:-0.1,scaleX:0.53,scaleY:0.53,rotation:30,x:200.1},15).wait(1));

	// graph
	this.instance_1 = new lib.logo_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(90));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-40,220,80);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.instruction_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.instruction_1_mc_1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.bg_large_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.full_screen_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// icon
	this.instance = new lib.full_screen_1_mc();

	this.instance_1 = new lib.full_screen_2_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	// bg
	this.instance_2 = new lib.bg_small_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect];


(lib.free_games_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.free_games_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(39).to({y:-5},5).to({y:0},5).to({y:-5},5).to({y:0},5).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-60,-61,120,120), new cjs.Rectangle(-60,-62,120,120), new cjs.Rectangle(-60,-63,120,120), new cjs.Rectangle(-60,-64,120,120), new cjs.Rectangle(-60,-65,120,120), new cjs.Rectangle(-60,-64,120,120), new cjs.Rectangle(-60,-63,120,120), new cjs.Rectangle(-60,-62,120,120), new cjs.Rectangle(-60,-61,120,120), new cjs.Rectangle(-60,-60,120,120), new cjs.Rectangle(-60,-61,120,120), new cjs.Rectangle(-60,-62,120,120), new cjs.Rectangle(-60,-63,120,120), new cjs.Rectangle(-60,-64,120,120), new cjs.Rectangle(-60,-65,120,120), new cjs.Rectangle(-60,-64,120,120), new cjs.Rectangle(-60,-63,120,120), new cjs.Rectangle(-60,-62,120,120), new cjs.Rectangle(-60,-61,120,120), new cjs.Rectangle(-60,-60,120,120)];


(lib.free_games_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.free_games_3_mc();
	this.instance.setTransform(0,0,0.833,0.833);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// icon
	this.instance_1 = new lib.free_games_1_mc();
	this.instance_1.setTransform(0,0,0.833,0.833);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// bg
	this.instance_2 = new lib.bg_small_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.facebook_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.facebook_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1.17,scaleY:1.17},0).wait(1).to({scaleX:1,scaleY:1,alpha:0.801},0).wait(1).to({scaleX:1.17,scaleY:1.17,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, new cjs.Rectangle(-70,-70,140,140), new cjs.Rectangle(-60,-60,120,120), new cjs.Rectangle(-70,-70,140,140)];


(lib.credits_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.credits_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.bg_small_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect];


(lib.banner_play_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.banner_play_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(29).to({scaleX:0.83,scaleY:0.83,x:-5},10).to({x:5},10).to({scaleX:1,scaleY:1,x:0},10).wait(21));

	// bg
	this.instance_1 = new lib.banner_play_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(80));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.banner_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.banner_play_0_mc();
	this.instance.setTransform(0,100,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.banner_2_img();
	this.instance_1.setTransform(-87,-130,0.867,0.867);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AuDUUMAAAgomIcHAAMAAAAomg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-130,180,275);
p.frameBounds = [rect];


(lib.banner_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.banner_play_0_mc();
	this.instance.setTransform(0,100,0.75,0.75);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.banner_1_img();
	this.instance_1.setTransform(-87,-130,0.867,0.867);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("AuDUTMAAAgolIcHAAMAAAAolg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-90,-130,180,275);
p.frameBounds = [rect];


(lib.again_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// icon
	this.instance = new lib.again_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.bg_large_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95,-95,190,190);
p.frameBounds = [rect];


(lib.redirect_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.remove_btn = new lib.remove_btn();
	this.remove_btn.setTransform(585,115);
	new cjs.ButtonHelper(this.remove_btn, 0, 1, 2, false, new lib.remove_btn(), 3);

	this.timeline.addTween(cjs.Tween.get(this.remove_btn).wait(1));

	// banner
	this.banner_mc = new lib.redirect_2_mc();
	this.banner_mc.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.banner_mc).wait(1));

	// bg
	this.instance = new lib.redirect_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.preloader_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// indicator
	this.indicator_mc = new lib.preloader_6_mc();
	this.indicator_mc.setTransform(-130,-15);

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-35,300,70);
p.frameBounds = [rect];


(lib.orientation_lock_9_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.orientation_lock_7_mc();
	this.instance.setTransform(-18.5,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-53.5,-12,107,24);
p.frameBounds = [rect];


(lib.orientation_lock_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.orientation_lock_9_mc();
	this.instance.setTransform(0,-208);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.orientation_lock_5_mc();
	this.instance_1.setTransform(0,210);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// graph
	this.instance_2 = new lib.orientation_lock_4_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// graph
	this.instance_3 = new lib.orientation_lock_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-150,-250,300,500);
p.frameBounds = [rect];


(lib.orientation_lock_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.orientation_lock_10_mc();
	this.instance.setTransform(440,210);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// graph
	this.instance_1 = new lib.orientation_lock_2_mc();
	this.instance_1.setTransform(210,280.1,0.833,0.833,0,0,0,0,0.1);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// graph
	this.instance_2 = new lib.orientation_lock_2_mc();
	this.instance_2.setTransform(510,430,0.833,0.833,90);
	this.instance_2.alpha = 0.5;

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(85,71.7,633.3,483.3);
p.frameBounds = [rect];


(lib.orientation_lock_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.orientation_lock_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("#000000").s().p("EhduAwcMAAAhg2MC7dAAAMAAABg2g");
	this.shape.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-10,1200,620);
p.frameBounds = [rect];


(lib.InstructionScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.remove_btn = new lib.remove_btn();
	this.remove_btn.setTransform(750,50);
	new cjs.ButtonHelper(this.remove_btn, 0, 1, 2, false, new lib.remove_btn(), 3);

	this.timeline.addTween(cjs.Tween.get(this.remove_btn).wait(1));

	// text
	this.instance = new lib.instruction_2_mc();
	this.instance.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.instance_1 = new lib.instruction_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.top_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.t6();
	this.instance.setTransform(3.5,136,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Aphg3IGzoHIEvgBIHhIvIi9JMIs8AEg");
	this.shape.setTransform(3.3,49.3);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-57.6,-8.3,122,115.3);
p.frameBounds = [rect];


(lib.top_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.t5();
	this.instance.setTransform(3,136,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AprMCImDmgIMRxdIIcgGIKwO1IknJOg");
	this.shape.setTransform(-3.3,69);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-104,-8,201.5,155);
p.frameBounds = [rect];


(lib.top_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.t4();
	this.instance.setTransform(2.5,136,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("Ak5LTIklusIGnn/IGFgIIGRJgIkjNhg");
	this.shape.setTransform(-1.1,65.1);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-61.9,-8.6,121.5,147.5);
p.frameBounds = [rect];


(lib.top_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.t3();
	this.instance.setTransform(3.5,136,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AlmMXIkju4IGEpzIG/gCIHQF/IjzSug");
	this.shape.setTransform(-0.5,70.9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-65.6,-8.3,130.2,158.4);
p.frameBounds = [rect];


(lib.top_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.t2();
	this.instance.setTransform(3,136,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AkoMOIrRniIMbw4IHNgFIMLPUIq4JPg");
	this.shape.setTransform(0,69.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-101.8,-8.8,203.7,157.4);
p.frameBounds = [rect];


(lib.top_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.t1();
	this.instance.setTransform(3,136,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AmELwIjLvYIHToLIFOgGIF9I4IjSO7g");
	this.shape.setTransform(-1.6,68);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60.8,-8.3,118.4,152.6);
p.frameBounds = [rect];


(lib.prev_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_mc();
	this.instance.setTransform(133.3,0,0.889,0.889,0,0,180,-150,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-225.7,426.5,451.4);
p.frameBounds = [rect];


(lib.prev_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_2_mc();
	this.instance.setTransform(-0.9,0,0.75,0.75,0,0,180,1.2,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-190.5,352.5,381.1);
p.frameBounds = [rect];


(lib.pointer_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// animation
	this.instance = new lib.body_pointer_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).to({scaleX:0.83,scaleY:0.83},14).to({scaleX:1,scaleY:1},15).wait(1));

	// animation
	this.waves_mc = new lib.animation_for_pointer_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.waves_mc).wait(30));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-112,-59,120,120);
p.frameBounds = [rect, new cjs.Rectangle(-110.6,-58.2,118.6,118.6), new cjs.Rectangle(-109.3,-57.5,117.2,117.2), new cjs.Rectangle(-107.9,-56.8,115.7,115.7), new cjs.Rectangle(-106.6,-56.1,114.3,114.3), new cjs.Rectangle(-105.3,-55.4,112.9,112.9), new cjs.Rectangle(-104,-54.7,111.5,111.5), new cjs.Rectangle(-102.6,-54,110,110), new cjs.Rectangle(-101.3,-53.3,108.6,108.6), new cjs.Rectangle(-99.9,-52.6,107.2,107.2), new cjs.Rectangle(-98.6,-51.9,105.7,105.7), new cjs.Rectangle(-97.3,-51.2,104.3,104.3), new cjs.Rectangle(-95.9,-50.5,102.9,102.9), new cjs.Rectangle(-94.6,-49.8,101.5,101.5), new cjs.Rectangle(-93.3,-49.1,100,100), new cjs.Rectangle(-94.5,-49.8,101.4,101.4), new cjs.Rectangle(-95.8,-50.4,102.7,102.7), new cjs.Rectangle(-97,-51.1,104,104), new cjs.Rectangle(-98.3,-51.7,105.4,105.4), new cjs.Rectangle(-99.5,-52.4,106.7,106.7), new cjs.Rectangle(-100.7,-53,108,108), new cjs.Rectangle(-102,-53.7,109.4,109.4), new cjs.Rectangle(-103.2,-54.4,110.7,110.7), new cjs.Rectangle(-104.5,-55,112,112), new cjs.Rectangle(-105.7,-55.7,113.4,113.4), new cjs.Rectangle(-107,-56.3,114.7,114.7), new cjs.Rectangle(-108.2,-57,116,116), new cjs.Rectangle(-109.5,-57.6,117.4,117.4), new cjs.Rectangle(-110.7,-58.3,118.7,118.7), new cjs.Rectangle(-112,-59,120,120)];


(lib.next_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_mc();
	this.instance.setTransform(-133.3,0,0.889,0.889,0,0,0,-150,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-346.5,-225.7,426.5,451.4);
p.frameBounds = [rect];


(lib.next_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.nav_2_mc();
	this.instance.setTransform(0.9,0,0.75,0.75,0,0,0,1.2,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-292.4,-190.5,352.5,381.1);
p.frameBounds = [rect];


(lib.makeup_closet = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.blush_0 = new lib.blush_0_mc();
	this.blush_0.setTransform(180,-315);

	this.timeline.addTween(cjs.Tween.get(this.blush_0).to({_off:true},1).wait(2));

	// options
	this.blush_6 = new lib.blush_6_mc();
	this.blush_6.setTransform(230,65);

	this.blush_5 = new lib.blush_5_mc();
	this.blush_5.setTransform(250,-90);

	this.blush_4 = new lib.blush_4_mc();
	this.blush_4.setTransform(320,-250);

	this.blush_3 = new lib.blush_3_mc();
	this.blush_3.setTransform(-230,65);

	this.blush_2 = new lib.blush_2_mc();
	this.blush_2.setTransform(-250,-90);

	this.blush_1 = new lib.blush_1_mc();
	this.blush_1.setTransform(-320,-250);

	this.shadows_6 = new lib.shadows_6_mc();
	this.shadows_6.setTransform(-320,-245);

	this.shadows_5 = new lib.shadows_5_mc();
	this.shadows_5.setTransform(300,-90);

	this.shadows_4 = new lib.shadows_4_mc();
	this.shadows_4.setTransform(320,-245);

	this.shadows_3 = new lib.shadows_3_mc();
	this.shadows_3.setTransform(-240,60);

	this.shadows_2 = new lib.shadows_2_mc();
	this.shadows_2.setTransform(-300,-90);

	this.shadows_1 = new lib.shadows_1_mc();
	this.shadows_1.setTransform(240,60);

	this.lips_6 = new lib.lips_6_mc();
	this.lips_6.setTransform(-300,-200);

	this.lips_5 = new lib.lips_5_mc();
	this.lips_5.setTransform(190,-5);

	this.lips_4 = new lib.lips_4_mc();
	this.lips_4.setTransform(300,-200);

	this.lips_3 = new lib.lips_3_mc();
	this.lips_3.setTransform(-270,-20);

	this.lips_2 = new lib.lips_2_mc();
	this.lips_2.setTransform(-190,-5);

	this.lips_1 = new lib.lips_1_mc();
	this.lips_1.setTransform(270,-20);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.blush_1},{t:this.blush_2},{t:this.blush_3},{t:this.blush_4},{t:this.blush_5},{t:this.blush_6}]}).to({state:[{t:this.shadows_1},{t:this.shadows_2},{t:this.shadows_3},{t:this.shadows_4},{t:this.shadows_5},{t:this.shadows_6}]},1).to({state:[{t:this.lips_1},{t:this.lips_2},{t:this.lips_3},{t:this.lips_4},{t:this.lips_5},{t:this.lips_6}]},1).wait(1));

	// decor
	this.instance = new lib.wardrobe_1_2_mc();

	this.instance_1 = new lib.wardrobe_1_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-467,-355,934,601);
p.frameBounds = [rect, new cjs.Rectangle(-467,-300,934,546), new cjs.Rectangle(-467,-270,934,463)];


(lib.location_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.rewards_mc = new lib.rewards_mc();
	this.rewards_mc.setTransform(-70,90);

	this.instance = new lib.check_2_mc();
	this.instance.setTransform(105,80);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.rewards_mc}]},1).to({state:[{t:this.instance}]},1).wait(1));

	// graph
	this.instance_1 = new lib.location_0_4_img();
	this.instance_1.setTransform(-140,-140);

	this.instance_2 = new lib.location_1_4_img();
	this.instance_2.setTransform(-140,-140);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

	// decor
	this.instance_3 = new lib.circles_0_mc();
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1).to({_off:false},0).to({_off:true},1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AvdPeQmZmagBpEQABpDGZmaQGbmZJCgBQJDABGaGZQGbGaAAJDQAAJEmbGaQmaGZpDABQpCgBmbmZg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect, rect, new cjs.Rectangle(-140,-140,295,280)];


(lib.location_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.instance = new lib.check_2_mc();
	this.instance.setTransform(105,80);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({_off:false},0).wait(1));

	// graph
	this.instance_1 = new lib.location_0_3_img();
	this.instance_1.setTransform(-140,-140);

	this.instance_2 = new lib.location_1_3_img();
	this.instance_2.setTransform(-140,-140);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

	// decor
	this.instance_3 = new lib.circles_0_mc();
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1).to({_off:false},0).to({_off:true},1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AvdPeQmZmagBpEQABpDGZmaQGbmZJCgBQJDABGaGZQGbGaAAJDQAAJEmbGaQmaGZpDABQpCgBmbmZg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect, rect, new cjs.Rectangle(-140,-140,295,280)];


(lib.location_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.instance = new lib.check_2_mc();
	this.instance.setTransform(105,80);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({_off:false},0).wait(1));

	// graph
	this.instance_1 = new lib.location_0_2_img();
	this.instance_1.setTransform(-140,-140);

	this.instance_2 = new lib.location_1_2_img();
	this.instance_2.setTransform(-140,-140);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

	// decor
	this.instance_3 = new lib.circles_0_mc();
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1).to({_off:false},0).to({_off:true},1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AvdPeQmZmagBpEQABpDGZmaQGbmZJCgBQJDABGaGZQGbGaAAJDQAAJEmbGaQmaGZpDABQpCgBmbmZg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect, rect, new cjs.Rectangle(-140,-140,295,280)];


(lib.location_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.instance = new lib.check_2_mc();
	this.instance.setTransform(105,80);
	this.instance._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({_off:false},0).wait(1));

	// graph
	this.instance_1 = new lib.location_0_1_img();
	this.instance_1.setTransform(-140,-140);

	this.instance_2 = new lib.location_1_1_img();
	this.instance_2.setTransform(-140,-140);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_1}]}).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_2}]},1).wait(1));

	// decor
	this.instance_3 = new lib.circles_0_mc();
	this.instance_3._off = true;

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1).to({_off:false},0).to({_off:true},1).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AvdPeQmZmagBpEQABpDGZmaQGbmZJCgBQJDABGaGZQGbGaAAJDQAAJEmbGaQmaGZpDABQpCgBmbmZg");

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(3));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-140,280,280);
p.frameBounds = [rect, rect, new cjs.Rectangle(-140,-140,295,280)];


(lib.indicator_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AuqCLQg2ABgngmQglgmgBg2QABg0AlgnQAnglA2gBIdqAAQA1ABAmAlQAnAngBA0QABA2gnAmQgmAmg1gBg");
	mask.setTransform(109,14);

	// text
	this.output_numbers_comp = new lib.output_numbers_1_mc();
	this.output_numbers_comp.setTransform(110.1,-19.4,0.6,0.6,0,0,0,0.1,1);

	this.output_numbers_comp.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.output_numbers_comp).wait(1));

	// indicator
	this.indicator_mc = new lib.indicator_2_mc();

	this.indicator_mc.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(2,2,216,26);
p.frameBounds = [rect];


(lib.hint_filter_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		устанавливаем рус. или англ. название
		https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes
		*/
		this.stop();
		this.mouseChildren = false;
		this.mouseEnabled = false;
		this.body_mc.gotoAndStop(0);
		var lang_str = window.navigator.language || navigator.userLanguage;
		lang_str = lang_str.split("-")[0].toLowerCase();
		if ((lang_str == "ru") || (lang_str == "uk") || (lang_str == "be"))
		{
			this.body_mc.gotoAndStop("ru");
		}
		else if (lang_str == "de")
		{
			this.body_mc.gotoAndStop("de");
		}
		else if (lang_str == "fr")
		{
			this.body_mc.gotoAndStop("fr");
		}
		else if (lang_str == "es")
		{
			this.body_mc.gotoAndStop("es");
		}
		else if (lang_str == "pt")
		{
			this.body_mc.gotoAndStop("pt");
		}
		else
		{
			this.body_mc.gotoAndStop("en");
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.body_hint_filter_mc();
	this.body_mc.setTransform(0,0,1,1,0,0,0,-0.5,-0.5);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-89.5,-29.5,210,150);
p.frameBounds = [rect];


(lib.heroes_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero
	this.hero_1 = new lib.blondie();
	this.hero_1.setTransform(502.7,335.1,1,1,0,0,0,125.7,260.1);

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(1).to({x:532.7,y:330.1},0).wait(1).to({x:472.7,y:325.1},0).wait(1).to({x:532.7,y:330.1},0).wait(1).to({x:472.7,y:325.1},0).wait(1));

	// bg
	this.instance = new lib.background_6_img();
	this.instance.setTransform(-200,0);

	this.instance_1 = new lib.background_2_img();
	this.instance_1.setTransform(-200,0);

	this.instance_2 = new lib.background_3_img();
	this.instance_2.setTransform(-200,0);

	this.instance_3 = new lib.background_5_img();
	this.instance_3.setTransform(-200,0);

	this.instance_4 = new lib.background_4_img();
	this.instance_4.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,603.9);
p.frameBounds = [rect, rect=new cjs.Rectangle(-200,0,1200,600), rect, rect, rect];


(lib.heroes_0_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// heroes
	this.instance = new lib.barbie_main();
	this.instance.setTransform(634.1,1091.7,1,1,0,0,0,551.1,1091.7);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(292,4.8,541.7,629);
p.frameBounds = [rect];


(lib.dress_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.dr6();
	this.instance.setTransform(3,136,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AnlOQICB8bIMGgEIBEcfg");
	this.shape.setTransform(-3.2,84.8);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-228,-6.5,441,423.5);
p.frameBounds = [rect];


(lib.dress_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.dr5();
	this.instance.setTransform(3,136,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AqLsxIHvpjIG4gIIGoHVMABJAiwI4ZC0g");
	this.shape.setTransform(-5,136.5);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-91,-7.2,184,320.2);
p.frameBounds = [rect];


(lib.dress_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.dr4();
	this.instance.setTransform(3,136,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AqPmVIG+qTIHaAAIGrIUIANX/I2BA+g");
	this.shape.setTransform(2.9,96.6);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-76,-9.9,149.5,234.9);
p.frameBounds = [rect];


(lib.dress_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.dr3();
	this.instance.setTransform(3.5,136,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("EgFLAh/Imd+3IAA8IIHhpoIGMgFIGaGfIDKZgMgMPAlcg");
	this.shape.setTransform(5.6,213.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-69,-8.8,149.2,444.5);
p.frameBounds = [rect];


(lib.dress_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.dr2();
	this.instance.setTransform(3,136,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AqrsnIGpoQIEtgCIHIJbIFAf2I5lAhg");
	this.shape.setTransform(11.9,121.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-93,-12.3,219,322.3);
p.frameBounds = [rect];


(lib.dress_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.dr1();
	this.instance.setTransform(3,136,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AsASqIAH8+IG9o+IF5gCIFfEEMAFlAilg");
	this.shape.setTransform(13.3,116.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-100,-7.3,206,279.3);
p.frameBounds = [rect];


(lib.check_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.check_1_mc();
	this.instance.alpha = 0.012;

	this.instance_1 = new lib.check_2_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-50,-50,100,100);
p.frameBounds = [rect, rect];


(lib.bottom_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.b6();
	this.instance.setTransform(2.5,136,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("An3lXIFfpDIEiAAIE/HWIBfVSIxPANg");
	this.shape.setTransform(0.6,86.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-69,-5.9,125,193.9);
p.frameBounds = [rect];


(lib.bottom_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.b5();
	this.instance.setTransform(2.5,136,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AncU+MgAIgiCIFzoCIEzgCIEjHGIhWaXIjTI0g");
	this.shape.setTransform(-1.3,127);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-8.3,107,270.8);
p.frameBounds = [rect];


(lib.bottom_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.b4();
	this.instance.setTransform(2,136,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AlAaqMgDOgqyIHjqhIGAAEIC6JwIg/X/IlJTgg");
	this.shape.setTransform(-7,164.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-59.7,-6.3,111.3,341.3);
p.frameBounds = [rect];


(lib.bottom_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.b3();
	this.instance.setTransform(3,136,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AkVsTIIuADIHeYPI3tAVg");
	this.shape.setTransform(-1.9,71);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-77.8,-7.8,151.8,166.8);
p.frameBounds = [rect];


(lib.bottom_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.b2();
	this.instance.setTransform(2.5,136,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AkdraIIigCIHXWXI23Aig");
	this.shape.setTransform(-2.3,66);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-95.5,-7.4,184,175.4);
p.frameBounds = [rect];


(lib.bottom_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// Слой 1
	this.instance = new lib.b1();
	this.instance.setTransform(3,136,1,1,0,0,180);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// Слой 2
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(255,255,255,0.008)").s().p("AruIBIHpzTIGwAAIJES2IrYDvg");
	this.shape.setTransform(4.3,62.4);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-71,-9.9,150.5,144.8);
p.frameBounds = [rect];


(lib.bodyDressupPanel_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_1
	this.hero_1 = new lib.makeup_closet();

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-467,-355,934,601);
p.frameBounds = [rect];


(lib.body_locations_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// location_4
	this.location_4 = new lib.location_4_mc();
	this.location_4.setTransform(130,130,0.929,0.929);

	this.timeline.addTween(cjs.Tween.get(this.location_4).wait(1));

	// location_1
	this.location_1 = new lib.location_1_mc();
	this.location_1.setTransform(-130,-130,0.929,0.929);

	this.timeline.addTween(cjs.Tween.get(this.location_1).wait(1));

	// location_2
	this.location_2 = new lib.location_2_mc();
	this.location_2.setTransform(130,-130,0.929,0.929);

	this.timeline.addTween(cjs.Tween.get(this.location_2).wait(1));

	// location_3
	this.location_3 = new lib.location_3_mc();
	this.location_3.setTransform(-130,130,0.929,0.929);

	this.timeline.addTween(cjs.Tween.get(this.location_3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-260,-260,520,520);
p.frameBounds = [rect];


(lib.body_locations_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// location_3
	this.location_3 = new lib.location_3_mc();
	this.location_3.setTransform(-130,130,0.929,0.929);

	this.timeline.addTween(cjs.Tween.get(this.location_3).wait(1));

	// location_1
	this.location_1 = new lib.location_1_mc();
	this.location_1.setTransform(-130,-130,0.929,0.929);

	this.timeline.addTween(cjs.Tween.get(this.location_1).wait(1));

	// location_2
	this.location_2 = new lib.location_2_mc();
	this.location_2.setTransform(130,-130,0.929,0.929);

	this.timeline.addTween(cjs.Tween.get(this.location_2).wait(1));

	// location_4
	this.location_4 = new lib.location_4_mc();
	this.location_4.setTransform(130,130,0.929,0.929);

	this.timeline.addTween(cjs.Tween.get(this.location_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-260,-260,520,520);
p.frameBounds = [rect];


(lib.body_locations_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// location_2
	this.location_2 = new lib.location_2_mc();
	this.location_2.setTransform(130,-130,0.929,0.929);

	this.timeline.addTween(cjs.Tween.get(this.location_2).wait(1));

	// location_1
	this.location_1 = new lib.location_1_mc();
	this.location_1.setTransform(-130,-130,0.929,0.929);

	this.timeline.addTween(cjs.Tween.get(this.location_1).wait(1));

	// location_3
	this.location_3 = new lib.location_3_mc();
	this.location_3.setTransform(-130,130,0.929,0.929);

	this.timeline.addTween(cjs.Tween.get(this.location_3).wait(1));

	// location_4
	this.location_4 = new lib.location_4_mc();
	this.location_4.setTransform(130,130,0.929,0.929);

	this.timeline.addTween(cjs.Tween.get(this.location_4).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-260,-260,520,520);
p.frameBounds = [rect];


(lib.body_locations_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_64 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(64).call(this.frame_64).wait(1));

	// location_1
	this.location_1 = new lib.location_1_mc();
	this.location_1.setTransform(-130,-130,0.929,0.929);
	this.location_1.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_1).wait(19).to({scaleX:0.57,scaleY:0.57},0).to({scaleX:1,scaleY:1,alpha:0.801},12).to({scaleX:0.93,scaleY:0.93,alpha:1},3).wait(31));

	// location_2
	this.location_2 = new lib.location_2_mc();
	this.location_2.setTransform(130,-130,0.929,0.929);
	this.location_2.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_2).wait(29).to({scaleX:0.57,scaleY:0.57},0).to({scaleX:1,scaleY:1,alpha:0.801},12).to({scaleX:0.93,scaleY:0.93,alpha:1},3).wait(21));

	// location_3
	this.location_3 = new lib.location_3_mc();
	this.location_3.setTransform(-130,130,0.929,0.929);
	this.location_3.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_3).wait(39).to({scaleX:0.57,scaleY:0.57},0).to({scaleX:1,scaleY:1,alpha:0.801},12).to({scaleX:0.93,scaleY:0.93,alpha:1},3).wait(11));

	// location_4
	this.location_4 = new lib.location_4_mc();
	this.location_4.setTransform(130,130,0.929,0.929);
	this.location_4.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.location_4).wait(49).to({scaleX:0.57,scaleY:0.57},0).to({scaleX:1,scaleY:1,alpha:0.801},12).to({scaleX:0.93,scaleY:0.93,alpha:1},3).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-260,-260,520,520);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, new cjs.Rectangle(-265,-265,525,525), new cjs.Rectangle(-270,-270,530,530), new cjs.Rectangle(-266.6,-266.6,526.7,526.7), new cjs.Rectangle(-263.3,-263.3,523.4,523.4), rect=new cjs.Rectangle(-260,-260,520,520), rect, rect, rect, rect, rect, new cjs.Rectangle(-260,-265,525.1,525), new cjs.Rectangle(-260,-270,530,530), new cjs.Rectangle(-260,-266.6,526.7,526.7), new cjs.Rectangle(-260,-263.3,523.4,523.4), rect=new cjs.Rectangle(-260,-260,520,520), rect, rect, rect, rect, rect, new cjs.Rectangle(-265,-260,525,525.1), new cjs.Rectangle(-270,-260,530,530), new cjs.Rectangle(-266.6,-260,526.7,526.7), new cjs.Rectangle(-263.3,-260,523.4,523.4), rect=new cjs.Rectangle(-260,-260,520,520), rect, rect, rect, rect, rect, new cjs.Rectangle(-260,-260,525.1,525.1), new cjs.Rectangle(-260,-260,530,530), new cjs.Rectangle(-260,-260,526.7,526.7), new cjs.Rectangle(-260,-260,523.4,523.4), new cjs.Rectangle(-260,-260,520,520)];


(lib.beads_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(85,60);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// Слой 1
	this.instance = new lib.beads_6_img();
	this.instance.setTransform(-110,-110);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-110,245,220);
p.frameBounds = [rect];


(lib.beads_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(85,60);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// Слой 1
	this.instance = new lib.beads_5_img();
	this.instance.setTransform(-110,-110);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-110,245,220);
p.frameBounds = [rect];


(lib.beads_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(85,60);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// Слой 1
	this.instance = new lib.beads_4_img();
	this.instance.setTransform(-110,-110);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-110,245,220);
p.frameBounds = [rect];


(lib.beads_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(85,60);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// Слой 1
	this.instance = new lib.beads_3_img();
	this.instance.setTransform(-110,-110);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-110,245,220);
p.frameBounds = [rect];


(lib.beads_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(85,60);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// Слой 1
	this.instance = new lib.beads_2_img();
	this.instance.setTransform(-110,-110);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-110,245,220);
p.frameBounds = [rect];


(lib.beads_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(85,60);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// Слой 1
	this.instance = new lib.beads_1_img();
	this.instance.setTransform(-110,-110);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-110,245,220);
p.frameBounds = [rect];


(lib.animation_hint_filter_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_149 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(149).call(this.frame_149).wait(1));

	// animation
	this.instance = new lib.hint_filter_mc();
	this.instance.setTransform(0.5,0.5,1,1,0,0,0,0.5,0.5);
	this.instance.alpha = 0.012;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(59).to({alpha:1},10).wait(70).to({alpha:0.012},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-89.5,-29.5,210,150);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.CurtainScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.curtain_0_mc();
	this.body_mc.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-1200,0,3200,600);
p.frameBounds = [rect];


(lib.CopyrightScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// screen
	this.screen_mc = new lib.copyright_2_mc();
	this.screen_mc.setTransform(1000,600,1,1,0,0,0,600,300);

	this.timeline.addTween(cjs.Tween.get(this.screen_mc).wait(1));

	// bg
	this.instance = new lib.copyright_1_mc();
	this.instance.alpha = 0.801;

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.radio_button_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// button_0
	this.button_0_mc = new lib.radio_button_1_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.button_0_mc).wait(1));

	// button_1
	this.button_1_mc = new lib.radio_button_1_1_mc();
	this.button_1_mc.setTransform(0,40);

	this.timeline.addTween(cjs.Tween.get(this.button_1_mc).wait(1));

	// button_2
	this.button_2_mc = new lib.radio_button_1_2_mc();
	this.button_2_mc.setTransform(0,80);

	this.timeline.addTween(cjs.Tween.get(this.button_2_mc).wait(1));

	// button_3
	this.button_3_mc = new lib.radio_button_1_3_mc();
	this.button_3_mc.setTransform(0,120);

	this.timeline.addTween(cjs.Tween.get(this.button_3_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,160);
p.frameBounds = [rect];


(lib.radio_button_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2018 edapskov v 1.0
		*/
		createjs.EventDispatcher.initialize(this);
		/*
		
		*/
		this.gotoAndStop(0);
		this.mouseEnabled = true;
		this.mouseChildren = true;
		/*
		
		*/
		var container_mc = this.body_mc;
		container_mc.gotoAndStop(0);
		container_mc.mouseEnabled = true;
		container_mc.mouseChildren = true;
		/*
		
		*/
		var _that = this;
		var _value_num = 0;
		var _totalButtons_num = Number(container_mc.numChildren);
		/*
		
		*/
		this.setValueFunc = function(value_num)
		{
			_updateValueFunc(value_num);
		}
		/*
		
		*/
		this.getValueFunc = function()
		{
			return _getValueFunc();
		}
		/*
		
		*/
		function _updateButtonsFunc()
		{
			/*
			
			*/
			var button_mc;
			var i = 0;
			/*
			
			*/
			while(i < _totalButtons_num)
			{
				/*
				
				*/
				if(container_mc["button_" + i + "_mc"])
				{
					/*
					
					*/
					button_mc = container_mc["button_" + i + "_mc"];
					button_mc.gotoAndStop(0);
					button_mc.name = "button_" + i + "_mc";
					/*
					
					*/
					if(i == _value_num)
					{
						/*
						
						*/
						button_mc.mouseEnabled = false;
						button_mc.mouseChildren = false;
						button_mc.cursor = "default";
						button_mc.removeEventListener("click", _onClickButtonMcFunc, false);
						/*
						
						*/
						if(button_mc.check_mc)
						{
							button_mc.check_mc.gotoAndStop(1);
						}
					}
					else
					{
						/*
						
						*/
						button_mc.mouseEnabled = true;
						button_mc.mouseChildren = true;
						button_mc.cursor = "pointer";
						button_mc.addEventListener("click", _onClickButtonMcFunc, false);
						/*
						
						*/
						if(button_mc.check_mc)
						{
							button_mc.check_mc.gotoAndStop(0);
						}
					}
				}
				/*
				
				*/
				i++;
			}
		}
		/*
		
		*/
		function _onClickButtonMcFunc(event)
		{
			var current_mc = event.currentTarget;
			var temp_arr = current_mc.name.split("_");
			_updateValueFunc(temp_arr[1]);
		}
		/*
		 
		*/
		function _updateValueFunc(value_num)
		{
			/*
			
			*/
			if(value_num === undefined)
			{
				value_num = 0;
			}
			else
			{
				value_num = Number(value_num);
			}
			/*
			
			*/
			if(value_num < 0)
			{
				value_num = 0;
			}
			else if(value_num >= _totalButtons_num)
			{
				value_num = Number(_totalButtons_num - 1);
			}
			/*
			
			*/
			_value_num = value_num;
			/*
			
			*/
			_updateButtonsFunc();
			/*
			
			*/
			var user_event = new createjs.Event("change_radio_button");
			user_event.numberValue = _value_num;
			_that.dispatchEvent(user_event);
		}
		/*
		
		*/
		function _getValueFunc()
		{
			return _value_num;
		}
		/*
		
		*/
		_updateButtonsFunc();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.radio_button_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-20,-20,300,160);
p.frameBounds = [rect];


(lib.GravityExplosionMC = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2019 edapskov v 1.0
		*/
		this.gotoAndStop(0);
		this.mouseEnabled = false;
		this.mouseChildren = false;
		var body_mc = this.body_mc;
		body_mc.gotoAndStop(0);
		var example_mc = body_mc.example_mc;
		example_mc.gotoAndStop(0);
		example_mc.visible = false;
		/*
		переменные
		*/
		var _that = this;
		var _particleMaxSpeed_num = 4;
		var _particleFadeSpeed_num = 0.01;
		var _particleTotal_num = 25;
		var _particleRange_num = 100;
		var _gravity_num = 0.4;
		/*
		функция добавления частиц
		*/
		function _createExplosionFunc()
		{
			/*
			
			*/
			var particle_mc;
			var i = 0;
			/*
			
			*/
			while (i < _particleTotal_num)
			{
				/*
				
				*/
				var particle_mc = new lib.ParticleGravityExplosionMC();
				body_mc.addChild(particle_mc);
				particle_mc.gotoAndStop(0);
				particle_mc.gotoAndStop(Math.floor(Math.random() * particle_mc.totalFrames));
				particle_mc.x = 0;
				particle_mc.y = 0;
				particle_mc.rotation = Math.random() * 360;
				particle_mc.alpha = Math.random() * (1 - 0.5) + 0.5;
				/*
				
				*/
				particle_mc.boundyLeft_num = - _particleRange_num;
				particle_mc.boundyTop_num = - _particleRange_num;
				particle_mc.boundyRight_num = _particleRange_num;
				particle_mc.boundyBottom_num = _particleRange_num;
				/*
				
				*/
				particle_mc.speedX_num = Math.random() * _particleMaxSpeed_num - Math.random() * _particleMaxSpeed_num;
				particle_mc.speedY_num = Math.random() * _particleMaxSpeed_num - (Math.random() * _particleMaxSpeed_num);
				particle_mc.speedX_num *= _particleMaxSpeed_num;
				particle_mc.speedY_num *= _particleMaxSpeed_num;
				/*
				
				*/
				particle_mc.fadeSpeed_num = Math.random() * _particleFadeSpeed_num;
				/*
				
				*/
				particle_mc.addEventListener("tick", _onTickParticleFunc, false);
				/*
				
				*/
				i++;
			}
		}
		/*
		обновляем в каждом кадре
		*/
		function _onTickParticleFunc(event)
		{
			/*
			получаем частицу
			*/
			var target_mc = event.target;
			//target_mc.gotoAndStop(0);
			/*
			
			*/
			target_mc.alpha -= target_mc.fadeSpeed_num;
			target_mc.x += target_mc.speedX_num;
			target_mc.y += target_mc.speedY_num;
			/*
			
			*/
			if(target_mc.speedY_num < _particleMaxSpeed_num)
			{
				target_mc.speedY_num += _gravity_num;
			}
			/*
			
			*/
			if (target_mc.alpha <= 0 ||	target_mc.x < target_mc.boundyLeft_num || target_mc.x > target_mc.boundyRight_num || target_mc.y < target_mc.boundyTop_num || target_mc.y > target_mc.boundyBottom_num)
			{
				/*
				
				*/
				target_mc.parent.removeChild(target_mc);
				/*
				
				*/
				_particleTotal_num--;
				if(_particleTotal_num <= 0)
				{
					_that.parent.removeChild(_that);
				}
			}
		}
		/*
		запускаем
		*/
		_createExplosionFunc();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.gravity_explosion_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-18,-18,36,36);
p.frameBounds = [rect];


(lib.blinking_light_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		/*
		* @author edapskov
		* @copyright 2019 edapskov v 1.0
		*/
		this.gotoAndStop(0);
		this.mouseEnabled = false;
		this.mouseChildren = false;
		/*
		
		*/
		var _body_mc = this.body_mc;
		_body_mc.gotoAndStop(0);
		_body_mc.visible = false;
		/*
		
		*/
		var timeOut_id = setTimeout(_startAnimationBlinkingLightFunc, Math.random() * 2000);
		function _startAnimationBlinkingLightFunc()
		{
			/*
			
			*/
			clearTimeout(timeOut_id);
			/*
			
			*/
			_body_mc.play();
			_body_mc.visible = true;
		}
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(1));

	// body
	this.body_mc = new lib.blinking_light_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-40,-35.1,80,70.3);
p.frameBounds = [rect];


(lib.sound_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(2));

	// icon
	this.instance = new lib.sound_1_mc();

	this.instance_1 = new lib.sound_2_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1}]},1).wait(1));

	// bg
	this.instance_2 = new lib.bg_small_buttons_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(2));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-60,-60,120,120);
p.frameBounds = [rect, rect];


(lib.play_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.play_0_mc();
	this.instance.setTransform(0,0,0.842,0.842);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.95,scaleY:0.95},0).wait(1).to({scaleX:0.84,scaleY:0.84,alpha:0.801},0).wait(1).to({scaleX:0.95,scaleY:0.95,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.photo_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.photo_0_mc();
	this.instance.setTransform(0,0,0.842,0.842);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.95,scaleY:0.95},0).wait(1).to({scaleX:0.84,scaleY:0.84,alpha:0.801},0).wait(1).to({scaleX:0.95,scaleY:0.95,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.next_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.next_0_mc();
	this.instance.setTransform(0,0,0.842,0.842);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.95,scaleY:0.95},0).wait(1).to({scaleX:0.84,scaleY:0.84,alpha:0.801},0).wait(1).to({scaleX:0.95,scaleY:0.95,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.more_games_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// bg
	this.shape = new cjs.Shape();
	this.shape.graphics.f("rgba(0,0,0,0.008)").s().p("ApNOEQhXgBg9g9Qg9g+gBhWIAA1jQABhWA9g+QA9g9BXgBISbAAQBWABA+A9QA9A+ABBWIAAVjQgBBWg9A+Qg+A9hWABg");
	this.shape.setTransform(0,-9);

	this.timeline.addTween(cjs.Tween.get(this.shape).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-99,160,180);
p.frameBounds = [rect];


(lib.more_games_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.more_games_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(4));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-99,160,180);
p.frameBounds = [rect, rect, rect, rect];


(lib.logo_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.logo_0_mc();
	this.instance.setTransform(0,0,0.909,0.909);

	this.instance_1 = new lib.logo_1_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance_1,p:{scaleX:1,scaleY:1,alpha:1}}]},1).to({state:[{t:this.instance_1,p:{scaleX:0.909,scaleY:0.909,alpha:0.801}}]},1).to({state:[{t:this.instance_1,p:{scaleX:1,scaleY:1,alpha:1}}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-372.6,-230.8,472.7,461.7);
p.frameBounds = [rect, new cjs.Rectangle(-110,-40,220,80), new cjs.Rectangle(-100,-36.3,200,72.7), new cjs.Rectangle(-110,-40,220,80)];


(lib.instruction_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.instruction_0_mc();
	this.instance.setTransform(0,0,0.842,0.842);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.95,scaleY:0.95},0).wait(1).to({scaleX:0.84,scaleY:0.84,alpha:0.801},0).wait(1).to({scaleX:0.95,scaleY:0.95,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.free_games_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.free_games_0_mc();
	this.instance.setTransform(0,0,0.917,0.917);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1,scaleY:1},0).wait(1).to({scaleX:0.92,scaleY:0.92,alpha:0.801},0).wait(1).to({scaleX:1,scaleY:1,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect, new cjs.Rectangle(-60,-60,120,120), new cjs.Rectangle(-55,-55,110,110), new cjs.Rectangle(-60,-60,120,120)];


(lib.credits_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.credits_0_mc();
	this.instance.setTransform(0,0,0.917,0.917);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:1,scaleY:1},0).wait(1).to({scaleX:0.92,scaleY:0.92,alpha:0.801},0).wait(1).to({scaleX:1,scaleY:1,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-55,-55,110,110);
p.frameBounds = [rect, new cjs.Rectangle(-60,-60,120,120), new cjs.Rectangle(-55,-55,110,110), new cjs.Rectangle(-60,-60,120,120)];


(lib.again_btn = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// graph
	this.instance = new lib.again_0_mc();
	this.instance.setTransform(0,0,0.842,0.842);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1).to({scaleX:0.95,scaleY:0.95},0).wait(1).to({scaleX:0.84,scaleY:0.84,alpha:0.801},0).wait(1).to({scaleX:0.95,scaleY:0.95,alpha:1},0).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-80,-80,160,160);
p.frameBounds = [rect, new cjs.Rectangle(-90,-90,180,180), new cjs.Rectangle(-80,-80,160,160), new cjs.Rectangle(-90,-90,180,180)];


(lib.RedirectScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// body
	this.body_mc = new lib.redirect_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.PreloaderScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// logo
	this.logo_mc = new lib.preloader_5_mc();
	this.logo_mc.setTransform(400,260);

	this.timeline.addTween(cjs.Tween.get(this.logo_mc).wait(1));

	// play
	this.play_mc = new lib.preloader_12_mc();
	this.play_mc.setTransform(400,495);

	this.timeline.addTween(cjs.Tween.get(this.play_mc).wait(1));

	// indicator
	this.indicator_mc = new lib.preloader_9_mc();
	this.indicator_mc.setTransform(400,495);

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

	// bg
	this.bg_mc = new lib.preloader_1_mc();

	this.timeline.addTween(cjs.Tween.get(this.bg_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,600);
p.frameBounds = [rect];


(lib.OrientationLockScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// screen
	this.screen_mc = new lib.orientation_lock_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.screen_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-10,1200,620);
p.frameBounds = [rect];


(lib.WelcomeScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.instance = new lib.logo_0_mc();
	this.instance.setTransform(110,50,0.909,0.909);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,920);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,-49.9,0.583,0.583,0,0,0,0.1,0.1);

	this.freeGames_mc = new lib.free_games_btn();
	this.freeGames_mc.setTransform(400,820,0.727,0.727);
	new cjs.ButtonHelper(this.freeGames_mc, 0, 1, 2, false, new lib.free_games_btn(), 3);

	this.credits_btn = new lib.credits_btn();
	this.credits_btn.setTransform(200,550,0.727,0.727);
	new cjs.ButtonHelper(this.credits_btn, 0, 1, 2, false, new lib.credits_btn(), 3);

	this.instruction_btn = new lib.instruction_btn();
	this.instruction_btn.setTransform(400,700);
	new cjs.ButtonHelper(this.instruction_btn, 0, 1, 2, false, new lib.instruction_btn(), 3);

	this.play_btn = new lib.play_btn();
	this.play_btn.setTransform(710,510);
	new cjs.ButtonHelper(this.play_btn, 0, 1, 2, false, new lib.play_btn(), 3);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.play_btn},{t:this.instruction_btn},{t:this.credits_btn},{t:this.freeGames_mc},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn},{t:this.instance}]}).wait(1));

	// title
	this.instance_1 = new lib.animation_title_mc();
	this.instance_1.setTransform(200,280);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// decor
	this.instance_2 = new lib.lower_shadow_mc();
	this.instance_2.setTransform(-200,400);
	this.instance_2.alpha = 0.5;
	this.instance_2.cache(-2,-2,1204,204);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

	// heroes
	this.instance_3 = new lib.heroes_0_mc();
	this.instance_3.setTransform(416.8,545.9,1,1,0,0,0,416.8,545.9);

	this.timeline.addTween(cjs.Tween.get(this.instance_3).wait(1));

	// decor
	this.instance_4 = new lib.blinking_light_3_mc();
	this.instance_4.setTransform(20,316,0.75,0.749);

	this.instance_5 = new lib.blinking_light_3_mc();
	this.instance_5.setTransform(427,311,0.75,0.749);

	this.instance_6 = new lib.blinking_light_3_mc();
	this.instance_6.setTransform(794,103,0.5,0.5);

	this.instance_7 = new lib.blinking_light_3_mc();
	this.instance_7.setTransform(265.1,40,0.5,0.5,0,0,0,0.1,0);

	this.instance_8 = new lib.blinking_light_3_mc();
	this.instance_8.setTransform(270,495,0.75,0.749);

	this.instance_9 = new lib.blinking_light_3_mc();
	this.instance_9.setTransform(661,300);

	this.instance_10 = new lib.blinking_light_3_mc();
	this.instance_10.setTransform(36.1,116,0.625,0.625,0,0,0,0.1,0);

	this.instance_11 = new lib.blinking_light_3_mc();
	this.instance_11.setTransform(92,417);

	this.instance_12 = new lib.blinking_light_3_mc();
	this.instance_12.setTransform(380,388);

	this.instance_13 = new lib.blinking_light_3_mc();
	this.instance_13.setTransform(354,75);

	this.instance_14 = new lib.blinking_light_3_mc();
	this.instance_14.setTransform(188.1,112.2,0.75,0.749,-6.9,0,0,0.1,0.3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance_14},{t:this.instance_13},{t:this.instance_12},{t:this.instance_11},{t:this.instance_10},{t:this.instance_9},{t:this.instance_8},{t:this.instance_7},{t:this.instance_6},{t:this.instance_5},{t:this.instance_4}]}).wait(1));

	// bg
	this.instance_15 = new lib.background_1_img();
	this.instance_15.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_15).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-280.8,1262.7,1281.9);
p.frameBounds = [rect];


(lib.photoContainer_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// logo
	this.logo_btn = new lib.logotype_mc();
	this.logo_btn.setTransform(100,575.1,0.529,0.529,0,0,0,0,0.1);

	this.timeline.addTween(cjs.Tween.get(this.logo_btn).wait(1));

	// heroes
	this.heroes_mc = new lib.heroes_mc();
	this.heroes_mc.setTransform(-1,0.1,1,1,0,0,0,-1,0.1);

	this.timeline.addTween(cjs.Tween.get(this.heroes_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,0,1200,603.9);
p.frameBounds = [rect];


(lib.locations_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{location_1:0,location_2:1,location_3:2,location_4:3});

	// body
	this.body_1_mc = new lib.body_locations_1_mc();

	this.body_2_mc = new lib.body_locations_2_mc();

	this.body_3_mc = new lib.body_locations_3_mc();

	this.body_4_mc = new lib.body_locations_4_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.body_1_mc}]}).to({state:[{t:this.body_2_mc}]},1).to({state:[{t:this.body_3_mc}]},1).to({state:[{t:this.body_4_mc}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-260,-260,520,520);
p.frameBounds = [rect, rect, rect, rect];


(lib.indicator_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// indicator
	this.indicator_mc = new lib.indicator_1_mc();
	this.indicator_mc.setTransform(-110,-15);

	this.timeline.addTween(cjs.Tween.get(this.indicator_mc).wait(1));

	// bg
	this.instance = new lib.indicator_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-140,-47,280,87);
p.frameBounds = [rect];


(lib.hairstyle_8_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(85,60);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// Слой 1
	this.instance = new lib.hairstyle_8_img();
	this.instance.setTransform(-110,-110);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-110,245,220);
p.frameBounds = [rect];


(lib.hairstyle_7_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(85,60);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// Слой 1
	this.instance = new lib.hairstyle_7_img();
	this.instance.setTransform(-110,-110);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-110,245,220);
p.frameBounds = [rect];


(lib.hairstyle_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(85,60);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// Слой 1
	this.instance = new lib.hairstyle_6_img();
	this.instance.setTransform(-110,-110);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-110,245,220);
p.frameBounds = [rect];


(lib.hairstyle_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(85,60);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// Слой 1
	this.instance = new lib.hairstyle_5_img();
	this.instance.setTransform(-110,-110);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-110,245,220);
p.frameBounds = [rect];


(lib.hairstyle_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(85,60);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// Слой 1
	this.instance = new lib.hairstyle_4_img();
	this.instance.setTransform(-110,-110);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-110,245,220);
p.frameBounds = [rect];


(lib.hairstyle_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(85,60);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// Слой 1
	this.instance = new lib.hairstyle_3_img();
	this.instance.setTransform(-110,-110);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-110,245,220);
p.frameBounds = [rect];


(lib.hairstyle_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(85,60);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// Слой 1
	this.instance = new lib.hairstyle_2_img();
	this.instance.setTransform(-110,-110);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-110,245,220);
p.frameBounds = [rect];


(lib.hairstyle_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(85,60);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// Слой 1
	this.instance = new lib.hairstyle_1_img();
	this.instance.setTransform(-110,-110);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-110,245,220);
p.frameBounds = [rect];


(lib.filters_open_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hint
	this.instance = new lib.animation_hint_filter_mc();
	this.instance.setTransform(-105,-135);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(50));

	// animation
	this.instance_1 = new lib.filters_body_open_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).to({alpha:0.801},19).to({alpha:1},30).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-194.5,-164.5,239.5,189.5);
p.frameBounds = [rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect, rect];


(lib.filters_container_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.exit_mc = new lib.filters_exit_mc();
	this.exit_mc.setTransform(0,-145);

	this.open_mc = new lib.filters_open_mc();
	this.open_mc.setTransform(0,-155);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.open_mc},{t:this.exit_mc}]}).wait(1));

	// title
	this.instance = new lib.corner_filters_mc();
	this.instance.setTransform(118,-58,0.833,0.833);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// filters
	this.filters_mc = new lib.radio_button_1_mc();
	this.filters_mc.setTransform(-120,-65);

	this.timeline.addTween(cjs.Tween.get(this.filters_mc).wait(1));

	// bg
	this.instance_1 = new lib.filters_bg_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-194.5,-319.5,395.3,449.5);
p.frameBounds = [rect];


(lib.filters_animation_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{open:0,exit:9});

	// timeline functions:
	this.frame_9 = function() {
		this.stop();
	}
	this.frame_19 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).wait(9).call(this.frame_9).wait(10).call(this.frame_19).wait(1));

	// animation
	this.filters_container_mc = new lib.filters_container_mc();
	this.filters_container_mc.setTransform(400,730);

	this.timeline.addTween(cjs.Tween.get(this.filters_container_mc).to({y:450},9).to({y:730},10).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(205.5,410.5,395.3,449.5);
p.frameBounds = [rect, new cjs.Rectangle(205.5,379.4,395.3,449.5), new cjs.Rectangle(205.5,348.3,395.3,449.5), new cjs.Rectangle(205.5,317.2,395.3,449.5), new cjs.Rectangle(205.5,286.1,395.3,449.5), new cjs.Rectangle(205.5,255,395.3,449.5), new cjs.Rectangle(205.5,223.9,395.3,449.5), new cjs.Rectangle(205.5,192.7,395.3,449.5), new cjs.Rectangle(205.5,161.6,395.3,449.5), new cjs.Rectangle(205.5,130.5,395.3,449.5), new cjs.Rectangle(205.5,158.5,395.3,449.5), new cjs.Rectangle(205.5,186.5,395.3,449.5), new cjs.Rectangle(205.5,214.5,395.3,449.5), new cjs.Rectangle(205.5,242.5,395.3,449.5), new cjs.Rectangle(205.5,270.5,395.3,449.5), new cjs.Rectangle(205.5,298.5,395.3,449.5), new cjs.Rectangle(205.5,326.5,395.3,449.5), new cjs.Rectangle(205.5,354.5,395.3,449.5), new cjs.Rectangle(205.5,382.5,395.3,449.5), new cjs.Rectangle(205.5,410.5,395.3,449.5)];


(lib.earrings_6_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(85,60);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// Слой 1
	this.instance = new lib.earrings_6_img();
	this.instance.setTransform(-110,-110);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-110,245,220);
p.frameBounds = [rect];


(lib.earrings_5_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(85,60);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// Слой 1
	this.instance = new lib.earrings_5_img();
	this.instance.setTransform(-110,-110);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-110,245,220);
p.frameBounds = [rect];


(lib.earrings_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(85,60);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// Слой 1
	this.instance = new lib.earrings_4_img();
	this.instance.setTransform(-110,-110);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-110,245,220);
p.frameBounds = [rect];


(lib.earrings_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(85,60);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// Слой 1
	this.instance = new lib.earrings_3_img();
	this.instance.setTransform(-110,-110);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-110,245,220);
p.frameBounds = [rect];


(lib.earrings_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(85,60);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// Слой 1
	this.instance = new lib.earrings_2_img();
	this.instance.setTransform(-110,-110);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-110,245,220);
p.frameBounds = [rect];


(lib.earrings_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// check
	this.check_mc = new lib.check_mc();
	this.check_mc.setTransform(85,60);

	this.timeline.addTween(cjs.Tween.get(this.check_mc).wait(1));

	// Слой 1
	this.instance = new lib.earrings_1_img();
	this.instance.setTransform(-110,-110);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-110,-110,245,220);
p.frameBounds = [rect];


(lib.dressupPanel_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_mc = new lib.next_3_mc();
	this.next_mc.setTransform(100,120);

	this.prev_mc = new lib.prev_3_mc();
	this.prev_mc.setTransform(-100,120);

	this.set_2 = new lib.set_0_mc();
	this.set_2.setTransform(0,-500);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.set_2},{t:this.prev_mc},{t:this.next_mc}]}).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-467,-550,934,860.6);
p.frameBounds = [rect];


(lib.closet1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.shoes_6 = new lib.shoes_6_mc();
	this.shoes_6.setTransform(198,-135);

	this.bag_0 = new lib.bag_0_mc();
	this.bag_0.setTransform(0,40);

	this.headdress_0 = new lib.headdress_0_mc();
	this.headdress_0.setTransform(198,-135);

	this.pet_0 = new lib.pet_0_mc();
	this.pet_0.setTransform(198,-150);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.shoes_6}]},4).to({state:[{t:this.headdress_0},{t:this.bag_0}]},1).to({state:[{t:this.pet_0}]},1).wait(1));

	// options
	this.dress_2 = new lib.dress_2_mc();
	this.dress_2.setTransform(110,-214);

	this.dress_3 = new lib.dress_3_mc();
	this.dress_3.setTransform(0,-214);

	this.dress_1 = new lib.dress_1_mc();
	this.dress_1.setTransform(-110,-214);

	this.dress_4 = new lib.dress_4_mc();
	this.dress_4.setTransform(110,-214);

	this.dress_5 = new lib.dress_5_mc();
	this.dress_5.setTransform(-110,-214);

	this.dress_6 = new lib.dress_6_mc();
	this.dress_6.setTransform(0,-214);

	this.top_1 = new lib.top_1_mc();
	this.top_1.setTransform(0,-212.5,1,1,0,0,0,0,1.5);

	this.top_3 = new lib.top_3_mc();
	this.top_3.setTransform(-110,-214);

	this.top_2 = new lib.top_2_mc();
	this.top_2.setTransform(110,-214);

	this.bottom_3 = new lib.bottom_3_mc();
	this.bottom_3.setTransform(100,-53);

	this.bottom_1 = new lib.bottom_1_mc();
	this.bottom_1.setTransform(0,-49,1,1,0,0,0,0,4);

	this.bottom_2 = new lib.bottom_2_mc();
	this.bottom_2.setTransform(-100,-53);

	this.top_6 = new lib.top_6_mc();
	this.top_6.setTransform(120,-196.6,1,1,0,0,0,0,17.4);

	this.top_5 = new lib.top_5_mc();
	this.top_5.setTransform(0,-214);

	this.top_4 = new lib.top_4_mc();
	this.top_4.setTransform(-120,-214);

	this.bottom_6 = new lib.bottom_6_mc();
	this.bottom_6.setTransform(0,-53);

	this.bottom_5 = new lib.bottom_5_mc();
	this.bottom_5.setTransform(100,-53);

	this.bottom_4 = new lib.bottom_4_mc();
	this.bottom_4.setTransform(-100,-53);

	this.shoes_5 = new lib.shoes_5_mc();
	this.shoes_5.setTransform(70,70);

	this.shoes_4 = new lib.shoes_4_mc();
	this.shoes_4.setTransform(-70,70);

	this.shoes_3 = new lib.shoes_3_mc();
	this.shoes_3.setTransform(100,-100);

	this.shoes_2 = new lib.shoes_2_mc();
	this.shoes_2.setTransform(0,-100);

	this.shoes_1 = new lib.shoes_1_mc();
	this.shoes_1.setTransform(-100,-100);

	this.bag_3 = new lib.bag_3_mc();
	this.bag_3.setTransform(100,90);

	this.bag_2 = new lib.bag_2_mc();
	this.bag_2.setTransform(-100,93);

	this.bag_1 = new lib.bag_1_mc();
	this.bag_1.setTransform(3,100);

	this.headdress_4 = new lib.headdress_4_mc();
	this.headdress_4.setTransform(-60,-165);

	this.headdress_3 = new lib.headdress_3_mc();
	this.headdress_3.setTransform(-85,-31);

	this.headdress_2 = new lib.headdress_2_mc();
	this.headdress_2.setTransform(60,-165);

	this.headdress_1 = new lib.headdress_1_mc();
	this.headdress_1.setTransform(60,-45);

	this.pet_3 = new lib.pet_3_mc();
	this.pet_3.setTransform(100,72);

	this.pet_2 = new lib.pet_2_mc();
	this.pet_2.setTransform(0,-133);

	this.pet_1 = new lib.pet_1_mc();
	this.pet_1.setTransform(-70,74);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.dress_1},{t:this.dress_3},{t:this.dress_2}]}).to({state:[{t:this.dress_6},{t:this.dress_5},{t:this.dress_4}]},1).to({state:[{t:this.bottom_2},{t:this.bottom_1},{t:this.bottom_3},{t:this.top_2},{t:this.top_3},{t:this.top_1}]},1).to({state:[{t:this.bottom_4},{t:this.bottom_5},{t:this.bottom_6},{t:this.top_4},{t:this.top_5},{t:this.top_6}]},1).to({state:[{t:this.shoes_1},{t:this.shoes_2},{t:this.shoes_3},{t:this.shoes_4},{t:this.shoes_5}]},1).to({state:[{t:this.headdress_1},{t:this.headdress_2},{t:this.headdress_3},{t:this.headdress_4},{t:this.bag_1},{t:this.bag_2},{t:this.bag_3}]},1).to({state:[{t:this.pet_1},{t:this.pet_2},{t:this.pet_3}]},1).wait(1));

	// decor
	this.instance = new lib.stick_mc();
	this.instance.setTransform(0,-200);

	this.instance_1 = new lib.stick_mc();
	this.instance_1.setTransform(0,-200);

	this.instance_2 = new lib.shelf_2_mc();
	this.instance_2.setTransform(0,100);

	this.instance_3 = new lib.shelf_2_mc();
	this.instance_3.setTransform(0,-70);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance,p:{y:-200}}]}).to({state:[{t:this.instance,p:{y:-200}}]},1).to({state:[{t:this.instance_1},{t:this.instance,p:{y:-40}}]},1).to({state:[{t:this.instance_1},{t:this.instance,p:{y:-40}}]},1).to({state:[{t:this.instance_3,p:{y:-70}},{t:this.instance_2,p:{y:100}}]},1).to({state:[{t:this.instance_3,p:{y:-150}},{t:this.instance_2,p:{y:-10}},{t:this.instance,p:{y:40}}]},1).to({state:[{t:this.instance_2,p:{y:-70}}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-220,-226.3,456,448);
p.frameBounds = [rect, new cjs.Rectangle(-228,-223.9,448,427), new cjs.Rectangle(-220,-222.8,440,337.8), new cjs.Rectangle(-220,-222.6,440,504.6), new cjs.Rectangle(-220,-155,440,285), new cjs.Rectangle(-220,-210,440,387.2), new cjs.Rectangle(-220,-211,440,421.4)];


(lib.bodyDressupPanel_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_1
	this.hero_1 = new lib.closet1();

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-220,-226.3,456,448);
p.frameBounds = [rect];


(lib.SelectionScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,900);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,-49.9,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn}]}).wait(1));

	// locations
	this.locations_mc = new lib.locations_mc();
	this.locations_mc.setTransform(400,300);

	this.timeline.addTween(cjs.Tween.get(this.locations_mc).wait(1));

	// decor
	this.instance = new lib.lower_shadow_mc();
	this.instance.setTransform(-200,400);
	this.instance.alpha = 0.102;
	this.instance.cache(-2,-2,1204,204);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// decor
	this.instance_1 = new lib.dot_background_img();
	this.instance_1.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// bg
	this.instance_2 = new lib.background_1_img();
	this.instance_2.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-280.8,1262.7,1261.9);
p.frameBounds = [rect];


(lib.ResultScreen = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// decor
	this.photoflash_comp = new lib.photoflash_0_mc();

	this.timeline.addTween(cjs.Tween.get(this.photoflash_comp).wait(1));

	// filters
	this.filters_animation_mc = new lib.filters_animation_mc();
	this.filters_animation_mc.setTransform(0,600);

	this.timeline.addTween(cjs.Tween.get(this.filters_animation_mc).wait(1));

	// btn
	this.facebook_btn = new lib.facebook_btn();
	this.facebook_btn.setTransform(100,700);
	new cjs.ButtonHelper(this.facebook_btn, 0, 1, 2, false, new lib.facebook_btn(), 3);

	this.freeGames_mc = new lib.free_games_btn();
	this.freeGames_mc.setTransform(580,700,0.727,0.727);
	new cjs.ButtonHelper(this.freeGames_mc, 0, 1, 2, false, new lib.free_games_btn(), 3);

	this.photo_btn = new lib.photo_btn();
	this.photo_btn.setTransform(700,500);
	new cjs.ButtonHelper(this.photo_btn, 0, 1, 2, false, new lib.photo_btn(), 3);

	this.playAgain_btn = new lib.again_btn();
	this.playAgain_btn.setTransform(100,500);
	new cjs.ButtonHelper(this.playAgain_btn, 0, 1, 2, false, new lib.again_btn(), 3);

	this.next_mc = new lib.next_mc();
	this.next_mc.setTransform(480,540);

	this.prev_mc = new lib.prev_mc();
	this.prev_mc.setTransform(320,540);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,-49.9,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.prev_mc},{t:this.next_mc},{t:this.playAgain_btn},{t:this.photo_btn},{t:this.freeGames_mc},{t:this.facebook_btn}]}).wait(1));

	// banners
	this.banner_2_mc = new lib.banner_2_mc();
	this.banner_2_mc.setTransform(720,-200,0.923,0.923);

	this.banner_1_mc = new lib.banner_1_mc();
	this.banner_1_mc.setTransform(80,-200,0.923,0.923);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.banner_1_mc},{t:this.banner_2_mc}]}).wait(1));

	// decor
	this.instance = new lib.lower_shadow_mc();
	this.instance.setTransform(-200,400);
	this.instance.alpha = 0.199;
	this.instance.cache(-2,-2,1204,204);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

	// photoContainer
	this.photoContainer_mc = new lib.photoContainer_mc();

	this.timeline.addTween(cjs.Tween.get(this.photoContainer_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-319.9,1262.7,1780);
p.frameBounds = [rect];


(lib.quest_2_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(340,-80);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1},{t:this.pointer_2}]}).wait(1));

	// indicator
	this.instance = new lib.hint_mc();
	this.instance.setTransform(382,-260,0.868,0.867);

	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(382,-160);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc},{t:this.instance}]}).wait(1));

	// tools
	this.dressupPanel_1_mc = new lib.dressupPanel_2_mc();
	this.dressupPanel_1_mc.setTransform(400,415);

	this.timeline.addTween(cjs.Tween.get(this.dressupPanel_1_mc).wait(1));

	// decor
	this.instance_1 = new lib.mirror_1_mc();
	this.instance_1.setTransform(400,280);

	this.timeline.addTween(cjs.Tween.get(this.instance_1).wait(1));

	// mask (mask)
	var mask = new cjs.Shape();
	mask._off = true;
	mask.graphics.p("AxxeRQr6r5ABw1QgBwyL6r6QL6r5QygBIA9ABIAnAnIAkgkQPdAtLKLJQL5L6AAQyQAAQ1r5L5Qr6L7w1AAQwyAAr6r7g");
	mask.setTransform(330,270);

	// objects
	this.hero_1 = new lib.barbie_makeup();
	this.hero_1.setTransform(457,233);

	this.hero_1.mask = mask;

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(1));

	// decor
	this.instance_2 = new lib.mirror_2_mc();
	this.instance_2.setTransform(400,280);

	this.timeline.addTween(cjs.Tween.get(this.instance_2).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-67,-329.4,934,1054.9);
p.frameBounds = [rect];


(lib.quest_1_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(90,260,1,1,0,45,-135);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1,p:{skewX:45,skewY:-135,x:90,y:260,regX:0,regY:0,rotation:0}},{t:this.pointer_2}]}).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,regX:0,regY:0,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,regX:0,regY:0,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,regX:0,regY:0,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:727.1,y:378.2,regX:0.1,regY:0.1,rotation:19.8}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,regX:0,regY:0,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:-45,skewY:135,x:80,y:420,regX:0,regY:0,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,regX:0,regY:0,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:685,y:366,regX:0,regY:0,rotation:-23}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:435,y:269,regX:0,regY:0,rotation:45}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:45,skewY:-135,x:342,y:215,regX:0,regY:0,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:507,y:398,regX:0,regY:0,rotation:-45}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:365,y:521,regX:0,regY:0,rotation:45}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:384,y:429,regX:0,regY:0,rotation:-45}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:642.1,y:380.1,regX:0.1,regY:0.1,rotation:12}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,regX:0,regY:0,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,regX:0,regY:0,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:688.1,y:458.2,regX:0.1,regY:0.1,rotation:22.8}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:300,y:375,regX:0,regY:0,rotation:-45}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:45,skewY:-135,x:500,y:380,regX:0,regY:0,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,regX:0,regY:0,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:130,y:230,regX:0,regY:0,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,regX:0,regY:0,rotation:0}},{t:this.pointer_2}]},1).to({state:[{t:this.pointer_1,p:{skewX:0,skewY:0,x:340,y:-80,regX:0,regY:0,rotation:0}},{t:this.pointer_2}]},1).wait(1));

	// arrows
	this.object_2 = new lib.arrow_1_mc();
	this.object_2.setTransform(381.9,215.2,0.92,0.92,0,180,0,-36,-11.1);

	this.object_3 = new lib.arrow_2_mc();
	this.object_3.setTransform(405.4,411.8,1,1,45,0,0,-36,-11);

	this.object_4 = new lib.arrow_3_mc();
	this.object_4.setTransform(401.1,507.6,0.678,0.678,0,135,-45,-36,-11.1);

	this.object_6 = new lib.arrow_4_mc();
	this.object_6.setTransform(410,217.5,1,1,90,0,0,-32.5,0);

	this.object_16 = new lib.arrow_5_mc();
	this.object_16.setTransform(351,279,1,1,0,0,180,-36,-11);

	this.object_17 = new lib.arrow_6_mc();
	this.object_17.setTransform(464,279,1,1,0,0,0,-36,-11);

	this.object_21 = new lib.arrow_7_mc();
	this.object_21.setTransform(402.4,406.8,1,1,45,0,0,-36,-11);

	this.object_23 = new lib.arrow_8_mc();
	this.object_23.setTransform(399.4,456.8,1,1,45,0,0,-36,-11);

	this.object_24 = new lib.arrow_9_mc();
	this.object_24.setTransform(402.1,490.2,0.904,0.904,0,135,-45,-36.1,-11.1);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.object_2}]},1).to({state:[{t:this.object_3}]},1).to({state:[{t:this.object_4}]},1).to({state:[]},1).to({state:[{t:this.object_6}]},1).to({state:[]},1).to({state:[{t:this.object_16}]},9).to({state:[{t:this.object_17}]},1).to({state:[]},1).to({state:[{t:this.object_21}]},3).to({state:[]},1).to({state:[{t:this.object_23}]},1).to({state:[{t:this.object_24}]},1).wait(1));

	// indicator
	this.instance = new lib.hint_mc();
	this.instance.setTransform(382,-260,0.868,0.867);

	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(382,-160);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]}).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:400,y:550}},{t:this.instance,p:{x:400,y:190}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).to({state:[{t:this.indicator_mc,p:{x:382,y:-160}},{t:this.instance,p:{x:382,y:-260}}]},1).wait(1));

	// objects
	this.object_1 = new lib.object_1_mc();
	this.object_1.setTransform(67,235);

	this.object_5 = new lib.object_5_mc();
	this.object_5.setTransform(755,373);

	this.object_7 = new lib.object_7_mc();
	this.object_7.setTransform(24,463);

	this.object_8 = new lib.object_8_mc();
	this.object_8.setTransform(400,290);

	this.object_9 = new lib.object_9_mc();
	this.object_9.setTransform(694,375);

	this.shape = new cjs.Shape();
	this.shape.graphics.f().s("rgba(0,255,0,0.996)").ss(1,1,1).p("AnzAJIAAgRAH0gIIAAAR");
	this.shape.setTransform(701,512);

	this.object_10 = new lib.object_10_mc();
	this.object_10.setTransform(443,280);

	this.object_11 = new lib.object_11_mc();
	this.object_11.setTransform(331,208);

	this.object_12 = new lib.object_12_mc();
	this.object_12.setTransform(516,390);

	this.object_13 = new lib.object_13_mc();
	this.object_13.setTransform(375,530);

	this.object_14 = new lib.object_14_mc();
	this.object_14.setTransform(394,419);

	this.object_15 = new lib.object_15_mc();
	this.object_15.setTransform(655,392);

	this.object_18 = new lib.object_18_mc();
	this.object_18.setTransform(706,469);

	this.object_19 = new lib.object_19_mc();
	this.object_19.setTransform(313,365);

	this.object_20 = new lib.object_20_mc();
	this.object_20.setTransform(493,376);

	this.object_22 = new lib.object_22_mc();
	this.object_22.setTransform(136,226);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.object_1}]}).to({state:[]},1).to({state:[{t:this.object_5}]},3).to({state:[]},1).to({state:[{t:this.object_7}]},1).to({state:[{t:this.object_8}]},1).to({state:[{t:this.shape},{t:this.object_9}]},1).to({state:[{t:this.object_10}]},1).to({state:[{t:this.object_11}]},1).to({state:[{t:this.object_12}]},1).to({state:[{t:this.object_13}]},1).to({state:[{t:this.object_14}]},1).to({state:[{t:this.object_15}]},1).to({state:[]},1).to({state:[{t:this.object_18}]},2).to({state:[{t:this.object_19}]},1).to({state:[{t:this.object_20}]},1).to({state:[]},1).to({state:[{t:this.object_22}]},1).to({state:[]},1).wait(2));

	// objects
	this.subject_1 = new lib.animation_2();
	this.subject_1.setTransform(551.1,1091.7,1,1,0,0,0,551.1,1091.7);

	this.subject_2 = new lib.animation_3();
	this.subject_2.setTransform(551.1,1091.7,1,1,0,0,0,551.1,1091.7);

	this.subject_3 = new lib.animation_4();
	this.subject_3.setTransform(551.1,1091.7,1,1,0,0,0,551.1,1091.7);

	this.subject_4 = new lib.animation_5();
	this.subject_4.setTransform(551.1,1091.7,1,1,0,0,0,551.1,1091.7);

	this.subject_5 = new lib.animation_6();
	this.subject_5.setTransform(551.1,1091.7,1,1,0,0,0,551.1,1091.7);

	this.subject_6 = new lib.animation_7();
	this.subject_6.setTransform(551.1,1091.7,1,1,0,0,0,551.1,1091.7);

	this.subject_7 = new lib.animation_8();
	this.subject_7.setTransform(551.1,1091.7,1,1,0,0,0,551.1,1091.7);

	this.subject_8 = new lib.animation_9();
	this.subject_8.setTransform(551.1,1091.7,1,1,0,0,0,551.1,1091.7);

	this.subject_9 = new lib.animation_10();
	this.subject_9.setTransform(551.1,1091.7,1,1,0,0,0,551.1,1091.7);

	this.subject_10 = new lib.animation_11();
	this.subject_10.setTransform(551.1,1091.7,1,1,0,0,0,551.1,1091.7);

	this.subject_11 = new lib.animation_12();
	this.subject_11.setTransform(551.1,1091.7,1,1,0,0,0,551.1,1091.7);

	this.subject_12 = new lib.animation_13();
	this.subject_12.setTransform(551.1,1091.7,1,1,0,0,0,551.1,1091.7);

	this.subject_13 = new lib.animation_14();
	this.subject_13.setTransform(551.1,1091.7,1,1,0,0,0,551.1,1091.7);

	this.subject_14 = new lib.animation_15();
	this.subject_14.setTransform(551.1,1091.7,1,1,0,0,0,551.1,1091.7);

	this.subject_15 = new lib.animation_16();
	this.subject_15.setTransform(551.1,1091.7,1,1,0,0,0,551.1,1091.7);

	this.subject_16 = new lib.animation_17();
	this.subject_16.setTransform(551.1,1091.7,1,1,0,0,0,551.1,1091.7);

	this.subject_17 = new lib.animation_18();
	this.subject_17.setTransform(551.1,1091.7,1,1,0,0,0,551.1,1091.7);

	this.subject_18 = new lib.animation_19();
	this.subject_18.setTransform(551.1,1091.7,1,1,0,0,0,551.1,1091.7);

	this.subject_19 = new lib.animation_20();
	this.subject_19.setTransform(551.1,1091.7,1,1,0,0,0,551.1,1091.7);

	this.subject_20 = new lib.animation_21();
	this.subject_20.setTransform(551.1,1091.7,1,1,0,0,0,551.1,1091.7);

	this.subject_21 = new lib.animation_22();
	this.subject_21.setTransform(551.1,1091.7,1,1,0,0,0,551.1,1091.7);

	this.subject_22 = new lib.animation_23();
	this.subject_22.setTransform(551.1,1091.7,1,1,0,0,0,551.1,1091.7);

	this.subject_23 = new lib.animation_24();
	this.subject_23.setTransform(551.1,1091.7,1,1,0,0,0,551.1,1091.7);

	this.subject_24 = new lib.animation_25();
	this.subject_24.setTransform(551.1,1091.7,1,1,0,0,0,551.1,1091.7);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.subject_1}]}).to({state:[{t:this.subject_2}]},1).to({state:[{t:this.subject_3}]},1).to({state:[{t:this.subject_4}]},1).to({state:[{t:this.subject_5}]},1).to({state:[{t:this.subject_6}]},1).to({state:[{t:this.subject_7}]},1).to({state:[{t:this.subject_8}]},1).to({state:[{t:this.subject_9}]},1).to({state:[{t:this.subject_10}]},1).to({state:[{t:this.subject_11}]},1).to({state:[{t:this.subject_12}]},1).to({state:[{t:this.subject_13}]},1).to({state:[{t:this.subject_14}]},1).to({state:[{t:this.subject_15}]},1).to({state:[{t:this.subject_16}]},1).to({state:[{t:this.subject_17}]},1).to({state:[{t:this.subject_18}]},1).to({state:[{t:this.subject_19}]},1).to({state:[{t:this.subject_20}]},1).to({state:[{t:this.subject_21}]},1).to({state:[{t:this.subject_22}]},1).to({state:[{t:this.subject_23}]},1).to({state:[{t:this.subject_24}]},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-112.9,-329.4,985.6,1234.6);
p.frameBounds = [rect, rect=new cjs.Rectangle(-112.9,-329.4,985.6,963.8), rect, rect, new cjs.Rectangle(-112.9,-329.4,985.6,1242.9), new cjs.Rectangle(-112.9,-329.4,985.6,963.8), new cjs.Rectangle(-142.3,-329.4,1015,1476.3), new cjs.Rectangle(-75.3,-139,984.4,795.4), new cjs.Rectangle(-75.3,-329.4,948,977.4), rect=new cjs.Rectangle(-75.3,-329.4,948,937.5), rect, rect, rect, rect, new cjs.Rectangle(-75.3,-329.4,948,1034.7), rect=new cjs.Rectangle(-75.3,-329.4,948,937.5), rect, new cjs.Rectangle(-75.3,-329.4,948,1043.4), rect=new cjs.Rectangle(-75.3,-329.4,948,937.5), rect, rect, new cjs.Rectangle(-75.3,-329.4,948,1086.6), new cjs.Rectangle(168.9,-329.4,480.2,967.9), new cjs.Rectangle(225.5,-329.4,450,968)];


(lib.LocationScreen_2 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(400.1,530.1,0.75,0.75,0,0,0,0.1,0.1);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,900,0.875,0.875);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,-49.9,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn},{t:this.next_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_2_mc();
	this.body_mc.setTransform(-1,1,1,1,0,0,0,-1,1);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_1_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-329.4,1262.7,1300.3);
p.frameBounds = [rect];


(lib.LocationScreen_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(700,510,0.875,0.875);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,900,0.875,0.875);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,-49.9,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn},{t:this.next_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_1_mc();
	this.body_mc.setTransform(214.8,824.6,1,1,0,0,0,214.8,824.6);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_1_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-329.4,1262.7,1300.3);
p.frameBounds = [rect];


(lib.hair_closet = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// no
	this.earrings_0 = new lib.earrings_0_mc();
	this.earrings_0.setTransform(-170,-320);

	this.beads_0 = new lib.beads_0_mc();
	this.beads_0.setTransform(-170,-320);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[]}).to({state:[{t:this.earrings_0}]},2).to({state:[{t:this.beads_0}]},2).wait(2));

	// options
	this.hair_4 = new lib.hairstyle_4_mc();
	this.hair_4.setTransform(270,-50);

	this.hair_3 = new lib.hairstyle_3_mc();
	this.hair_3.setTransform(290,-235);

	this.hair_2 = new lib.hairstyle_2_mc();
	this.hair_2.setTransform(-270,-50);

	this.hair_1 = new lib.hairstyle_1_mc();
	this.hair_1.setTransform(-290,-235);

	this.hair_8 = new lib.hairstyle_8_mc();
	this.hair_8.setTransform(270,-50);

	this.hair_7 = new lib.hairstyle_7_mc();
	this.hair_7.setTransform(290,-235);

	this.hair_6 = new lib.hairstyle_6_mc();
	this.hair_6.setTransform(-270,-50);

	this.hair_5 = new lib.hairstyle_5_mc();
	this.hair_5.setTransform(-290,-235);

	this.earrings_4 = new lib.earrings_4_mc();
	this.earrings_4.setTransform(270,-50);

	this.earrings_3 = new lib.earrings_3_mc();
	this.earrings_3.setTransform(290,-235);

	this.earrings_2 = new lib.earrings_2_mc();
	this.earrings_2.setTransform(-270,-50);

	this.earrings_1 = new lib.earrings_1_mc();
	this.earrings_1.setTransform(-290,-235);

	this.earrings_6 = new lib.earrings_6_mc();
	this.earrings_6.setTransform(-270,-50);

	this.earrings_5 = new lib.earrings_5_mc();
	this.earrings_5.setTransform(-290,-235);

	this.beads_2 = new lib.beads_2_mc();
	this.beads_2.setTransform(-270,-50);

	this.beads_1 = new lib.beads_1_mc();
	this.beads_1.setTransform(-290,-235);

	this.beads_4 = new lib.beads_4_mc();
	this.beads_4.setTransform(270,-50);

	this.beads_3 = new lib.beads_3_mc();
	this.beads_3.setTransform(290,-235);

	this.beads_6 = new lib.beads_6_mc();
	this.beads_6.setTransform(-270,-50);

	this.beads_5 = new lib.beads_5_mc();
	this.beads_5.setTransform(-290,-235);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.hair_1},{t:this.hair_2},{t:this.hair_3},{t:this.hair_4}]}).to({state:[{t:this.hair_5},{t:this.hair_6},{t:this.hair_7},{t:this.hair_8}]},1).to({state:[{t:this.earrings_1},{t:this.earrings_2},{t:this.earrings_3},{t:this.earrings_4}]},1).to({state:[{t:this.earrings_5},{t:this.earrings_6}]},1).to({state:[{t:this.beads_3},{t:this.beads_4},{t:this.beads_1},{t:this.beads_2}]},1).to({state:[{t:this.beads_5},{t:this.beads_6}]},1).wait(1));

	// decor
	this.instance = new lib.wardrobe_1_mc();

	this.instance_1 = new lib.wardrobe_1_3_mc();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.instance}]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).wait(1));
	this.timeline.addTween(cjs.Tween.get(this.instance).wait(2).to({_off:true},1).wait(1).to({_off:false},0).to({_off:true},1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-467,-345,934,538);
p.frameBounds = [rect, rect, new cjs.Rectangle(-467,-350,934,543), new cjs.Rectangle(-467,-350,332,543), new cjs.Rectangle(-467,-350,934,543), new cjs.Rectangle(-467,-350,332,543)];


(lib.dressupPanel_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_mc = new lib.next_3_mc();
	this.next_mc.setTransform(210,40);

	this.prev_mc = new lib.prev_3_mc();
	this.prev_mc.setTransform(-210,40);

	this.set_3 = new lib.set_0_mc();
	this.set_3.setTransform(0,-400);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.set_3},{t:this.prev_mc},{t:this.next_mc}]}).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_4_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.wardrobe_2_mc();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-270,-450,540,750);
p.frameBounds = [rect];


(lib.bodyDressupPanel_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// hero_1
	this.hero_1 = new lib.hair_closet();

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-467,-345,934,538);
p.frameBounds = [rect];


(lib.quest_4_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(340,-80);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1},{t:this.pointer_2}]}).wait(1));

	// indicator
	this.instance = new lib.hint_mc();
	this.instance.setTransform(382,-260,0.868,0.867);

	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(382,-160);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc},{t:this.instance}]}).wait(1));

	// tools
	this.dressupPanel_1_mc = new lib.dressupPanel_4_mc();
	this.dressupPanel_1_mc.setTransform(260,300);

	this.timeline.addTween(cjs.Tween.get(this.dressupPanel_1_mc).wait(1));

	// objects
	this.hero_1 = new lib.blondie();
	this.hero_1.setTransform(705.1,328.7,1,1,0,0,0,125.7,260.1);

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-10,-329.4,836.8,929.4);
p.frameBounds = [rect];


(lib.LocationScreen_4 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(710.1,520.1,0.75,0.75,0,0,0,0.1,0.1);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,900,0.875,0.875);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(760,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(690.1,-49.9,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(260,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn},{t:this.next_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_4_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_6_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-200,-329.4,1200,1300.3);
p.frameBounds = [rect];


(lib.dressupPanel_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_mc = new lib.next_3_mc();
	this.next_mc.setTransform(100,120);

	this.prev_mc = new lib.prev_3_mc();
	this.prev_mc.setTransform(-100,120);

	this.set_2 = new lib.set_0_mc();
	this.set_2.setTransform(0,-500);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.set_2},{t:this.prev_mc},{t:this.next_mc}]}).wait(1));

	// body
	this.body_mc = new lib.bodyDressupPanel_3_mc();

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-467,-550,934,860.6);
p.frameBounds = [rect];


(lib.quest_3_mc = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// pointers
	this.pointer_2 = new lib.pointer_mc();
	this.pointer_2.setTransform(460,-80);

	this.pointer_1 = new lib.pointer_mc();
	this.pointer_1.setTransform(340,-80);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.pointer_1},{t:this.pointer_2}]}).wait(1));

	// indicator
	this.instance = new lib.hint_mc();
	this.instance.setTransform(382,-260,0.868,0.867);

	this.indicator_mc = new lib.indicator_mc();
	this.indicator_mc.setTransform(382,-160);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.indicator_mc},{t:this.instance}]}).wait(1));

	// tools
	this.dressupPanel_1_mc = new lib.dressupPanel_3_mc();
	this.dressupPanel_1_mc.setTransform(400,415);

	this.timeline.addTween(cjs.Tween.get(this.dressupPanel_1_mc).wait(1));

	// objects
	this.hero_1 = new lib.hair();
	this.hero_1.setTransform(515.1,1091.7,1,1,0,0,0,551.1,1091.7);

	this.timeline.addTween(cjs.Tween.get(this.hero_1).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-67,-329.4,934,1080.1);
p.frameBounds = [rect];


(lib.LocationScreen_3 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// btn
	this.next_btn = new lib.next_btn();
	this.next_btn.setTransform(400.1,530.1,0.75,0.75,0,0,0,0.1,0.1);
	new cjs.ButtonHelper(this.next_btn, 0, 1, 2, false, new lib.next_btn(), 3);

	this.moreGames_btn = new lib.more_games_btn();
	this.moreGames_btn.setTransform(400,900,0.875,0.875);
	new cjs.ButtonHelper(this.moreGames_btn, 0, 1, 2, false, new lib.more_games_btn(), 3);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(700,40,0.583,0.583);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(100.1,-49.9,0.583,0.583,0,0,0,0.1,0.1);

	this.logo_btn = new lib.logo_btn();
	this.logo_btn.setTransform(110,-50);
	new cjs.ButtonHelper(this.logo_btn, 0, 1, 2, false, new lib.logo_btn(), 3);

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.logo_btn},{t:this.fullScreen_mc},{t:this.sound_mc},{t:this.moreGames_btn},{t:this.next_btn}]}).wait(1));

	// body
	this.body_mc = new lib.quest_3_mc();
	this.body_mc.setTransform(-1,0,1,1,0,0,0,-1,0);

	this.timeline.addTween(cjs.Tween.get(this.body_mc).wait(1));

	// bg
	this.instance = new lib.background_1_img();
	this.instance.setTransform(-200,0);

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(-262.6,-329.4,1262.7,1300.3);
p.frameBounds = [rect];


(lib.storage_1 = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// timeline functions:
	this.frame_0 = function() {
		this.stop();
	}

	// actions tween:
	this.timeline.addTween(cjs.Tween.get(this).call(this.frame_0).wait(20));

	// storage
	this.text = new cjs.Text("storage", "64px 'Arial'", "#FF0000");
	this.text.lineHeight = 74;
	this.text.lineWidth = 252;
	this.text.setTransform(2,2);

	this.instance = new lib.PreloaderScreen();

	this.instance_1 = new lib.CopyrightScreen();

	this.instance_2 = new lib.WelcomeScreen();

	this.instance_3 = new lib.SelectionScreen();
	this.instance_3.setTransform(0.1,-1,1,1,0,0,0,0.1,-1);

	this.instance_4 = new lib.LocationScreen_1();
	this.instance_4.setTransform(-1,0,1,1,0,0,0,-1,0);

	this.instance_5 = new lib.LocationScreen_2();
	this.instance_5.setTransform(1,-1.3,1,1,0,0,0,1,-1.3);

	this.instance_6 = new lib.LocationScreen_3();
	this.instance_6.setTransform(1,-0.7,1,1,0,0,0,1,-0.7);

	this.instance_7 = new lib.LocationScreen_4();

	this.instance_8 = new lib.RedirectScreen();

	this.instance_9 = new lib.ResultScreen();

	this.instance_10 = new lib.InstructionScreen();

	this.gravity_explosion_comp = new lib.GravityExplosionMC();
	this.gravity_explosion_comp.setTransform(345,50);

	this.instance_11 = new lib.TrackMove();
	this.instance_11.setTransform(270,50);

	this.instance_12 = new lib.Cursor();
	this.instance_12.setTransform(185,50);

	this.fullScreen_mc = new lib.full_screen_mc();
	this.fullScreen_mc.setTransform(115.1,50,0.583,0.583,0,0,0,0.1,0);

	this.sound_mc = new lib.sound_mc();
	this.sound_mc.setTransform(45.1,50,0.583,0.583,0,0,0,0.1,0);

	this.instance_13 = new lib.OrientationLockScreen();

	this.instance_14 = new lib.CurtainScreen();

	this.timeline.addTween(cjs.Tween.get({}).to({state:[{t:this.text}]}).to({state:[{t:this.instance}]},1).to({state:[{t:this.instance_1}]},1).to({state:[{t:this.instance_2}]},1).to({state:[{t:this.instance_3}]},1).to({state:[{t:this.instance_4}]},1).to({state:[{t:this.instance_5}]},1).to({state:[{t:this.instance_6}]},1).to({state:[{t:this.instance_7}]},1).to({state:[{t:this.instance_8}]},1).to({state:[{t:this.instance_9}]},1).to({state:[{t:this.instance_10}]},1).to({state:[{t:this.sound_mc},{t:this.fullScreen_mc},{t:this.instance_12},{t:this.instance_11},{t:this.gravity_explosion_comp}]},1).to({state:[{t:this.instance_13}]},1).to({state:[{t:this.instance_14}]},1).to({state:[]},1).wait(5));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(0,0,256.5,75.5);
p.frameBounds = [rect, rect=new cjs.Rectangle(-200,0,1200,600), rect, new cjs.Rectangle(-262.6,-280.8,1262.7,1281.9), new cjs.Rectangle(-262.6,-280.8,1262.7,1261.9), rect=new cjs.Rectangle(-262.6,-329.4,1262.7,1300.3), rect, rect, new cjs.Rectangle(-200,-329.4,1200,1300.3), new cjs.Rectangle(-200,0,1200,600), new cjs.Rectangle(-262.6,-319.9,1262.7,1780), new cjs.Rectangle(-200,0,1200,600), new cjs.Rectangle(10,0,353,100), new cjs.Rectangle(-200,-10,1200,620), new cjs.Rectangle(-1200,0,3200,600), rect=null, rect, rect, rect, rect];


// stage content:
(lib.storage = function(mode,startPosition,loop) {
	this.initialize(mode,startPosition,loop,{});

	// storage
	this.instance = new lib.storage_1();

	this.timeline.addTween(cjs.Tween.get(this.instance).wait(1));

}).prototype = p = new cjs.MovieClip();
p.nominalBounds = rect = new cjs.Rectangle(400,300,256.5,75.5);
p.frameBounds = [rect];

})(lib = lib||{}, images = images||{}, createjs = createjs||{}, ss = ss||{});
var lib, images, createjs, ss;