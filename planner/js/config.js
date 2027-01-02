class TwoWayMap {
    constructor(map) {
        this.map = map;
        this.reverseMap = {};
        this.keys = [];
        for (const key in map) {
            const value = map[key];
            this.reverseMap[value] = key;
            this.keys.push(key);
        }
    }
    get(key) { return this.map[key]; }
    revGet(key) { return this.reverseMap[key]; }
}

const matLookup = new TwoWayMap({

    100: "Nebra_1",
    101: "Nebra_2",
    102: "Nebra_3",
    103: "Nebra_4",
    110: "Phaistos_1",
    111: "Phaistos_2",
    112: "Phaistos_3",
    113: "Phaistos_4",
    120: "Wolfsegg_1",
    121: "Wolfsegg_2",
    122: "Wolfsegg_3",
    123: "Wolfsegg_4",
    130: "Nimrud_1",
    131: "Nimrud_2",
    132: "Nimrud_3",
    133: "Nimrud_4",
    140: "Mandragora_1",
    141: "Mandragora_2",
    142: "Mandragora_3",
    143: "Mandragora_4",
    150: "Rohonc_1",
    151: "Rohonc_2",
    152: "Rohonc_3",
    153: "Rohonc_4",
    160: "Aether_1",
    161: "Aether_2",
    162: "Aether_3",
    163: "Aether_4",
    170: "Antikythera_1",
    171: "Antikythera_2",
    172: "Antikythera_3",
    173: "Antikythera_4",
    180: "Voynich_1",
    181: "Voynich_2",
    182: "Voynich_3",
    183: "Voynich_4",
    190: "Haniwa_1",
    191: "Haniwa_2",
    192: "Haniwa_3",
    193: "Haniwa_4",
    200: "Totem_1",
    201: "Totem_2",
    202: "Totem_3",
    203: "Totem_4",
    210: "Baghdad_1",
    211: "Baghdad_2",
    212: "Baghdad_3",
    213: "Baghdad_4",
    220: "Fleece_1",
    221: "Fleece_2",
    222: "Fleece_3",
    223: "Fleece_4",
    230: "Okiku_1",
    231: "Okiku_2",
    232: "Okiku_3",
    233: "Okiku_4",
    240: "Colgante_1",
    241: "Colgante_2",
    242: "Colgante_3",
    243: "Colgante_4",
    250: "Atlantis_1",
    251: "Atlantis_2",
    252: "Atlantis_3",
    253: "Atlantis_4",
    260: "RomanDice_1",
    261: "RomanDice_2",
    262: "RomanDice_3",
    263: "RomanDice_4",
    270: "Quimbaya_1",
    271: "Quimbaya_2",
    272: "Quimbaya_3",
    273: "Quimbaya_4",
    280: "Rocket_1",
    281: "Rocket_2",
    282: "Rocket_3",
    283: "Rocket_4",
    290: "Mystery_1",
    291: "Mystery_2",
    292: "Mystery_3",
    293: "Mystery_4",

    2000: "Workbook_potentialmaxhp_3",
    2001: "Workbook_potentialattack_3",
    2002: "Workbook_potentialhealpower_3",

    3000: "BD_1_Hyakkiyako",
    3001: "BD_2_Hyakkiyako",
    3002: "BD_3_Hyakkiyako",
    3003: "BD_4_Hyakkiyako",
    3010: "BD_1_RedWinter",
    3011: "BD_2_RedWinter",
    3012: "BD_3_RedWinter",
    3013: "BD_4_RedWinter",
    3020: "BD_1_Trinity",
    3021: "BD_2_Trinity",
    3022: "BD_3_Trinity",
    3023: "BD_4_Trinity",
    3030: "BD_1_Gehenna",
    3031: "BD_2_Gehenna",
    3032: "BD_3_Gehenna",
    3033: "BD_4_Gehenna",
    3040: "BD_1_Abydos",
    3041: "BD_2_Abydos",
    3042: "BD_3_Abydos",
    3043: "BD_4_Abydos",
    3050: "BD_1_Millennium",
    3051: "BD_2_Millennium",
    3052: "BD_3_Millennium",
    3053: "BD_4_Millennium",
    3060: "BD_1_Arius",
    3061: "BD_2_Arius",
    3062: "BD_3_Arius",
    3063: "BD_4_Arius",
    3070: "BD_1_Shanhaijing",
    3071: "BD_2_Shanhaijing",
    3072: "BD_3_Shanhaijing",
    3073: "BD_4_Shanhaijing",
    3080: "BD_1_Valkyrie",
    3081: "BD_2_Valkyrie",
    3082: "BD_3_Valkyrie",
    3083: "BD_4_Valkyrie",
    3090: "BD_1_Highlander",
    3091: "BD_2_Highlander",
    3092: "BD_3_Highlander",
    3093: "BD_4_Highlander",
    3100: "BD_1_Wildhunt",
    3101: "BD_2_Wildhunt",
    3102: "BD_3_Wildhunt",
    3103: "BD_4_Wildhunt",
    3120: "BD_1_Odyssey",
    3121: "BD_2_Odyssey",
    3122: "BD_3_Odyssey",
    3123: "BD_4_Odyssey",

    4000: "TN_1_Hyakkiyako",
    4001: "TN_2_Hyakkiyako",
    4002: "TN_3_Hyakkiyako",
    4003: "TN_4_Hyakkiyako",
    4010: "TN_1_RedWinter",
    4011: "TN_2_RedWinter",
    4012: "TN_3_RedWinter",
    4013: "TN_4_RedWinter",
    4020: "TN_1_Trinity",
    4021: "TN_2_Trinity",
    4022: "TN_3_Trinity",
    4023: "TN_4_Trinity",
    4030: "TN_1_Gehenna",
    4031: "TN_2_Gehenna",
    4032: "TN_3_Gehenna",
    4033: "TN_4_Gehenna",
    4040: "TN_1_Abydos",
    4041: "TN_2_Abydos",
    4042: "TN_3_Abydos",
    4043: "TN_4_Abydos",
    4050: "TN_1_Millennium",
    4051: "TN_2_Millennium",
    4052: "TN_3_Millennium",
    4053: "TN_4_Millennium",
    4060: "TN_1_Arius",
    4061: "TN_2_Arius",
    4062: "TN_3_Arius",
    4063: "TN_4_Arius",
    4070: "TN_1_Shanhaijing",
    4071: "TN_2_Shanhaijing",
    4072: "TN_3_Shanhaijing",
    4073: "TN_4_Shanhaijing",
    4080: "TN_1_Valkyrie",
    4081: "TN_2_Valkyrie",
    4082: "TN_3_Valkyrie",
    4083: "TN_4_Valkyrie",
    4090: "TN_1_Highlander",
    4091: "TN_2_Highlander",
    4092: "TN_3_Highlander",
    4093: "TN_4_Highlander",
    4100: "TN_1_Wildhunt",
    4101: "TN_2_Wildhunt",
    4102: "TN_3_Wildhunt",
    4103: "TN_4_Wildhunt",
    4120: "TN_1_Odyssey",
    4121: "TN_2_Odyssey",
    4122: "TN_3_Odyssey",
    4123: "TN_4_Odyssey",

    5000: "favor_0_3",
    5001: "favor_1_3",
    5002: "favor_2_3",
    5003: "favor_3_3",
    5004: "favor_4_3",
    5005: "favor_5_3",
    5006: "favor_6_3",
    5007: "favor_7_3",
    5008: "favor_8_3",
    5009: "favor_9_3",
    5010: "favor_10_3",
    5011: "favor_11_3",
    5012: "favor_12_3",
    5013: "favor_13_3",
    5014: "favor_14_3",
    5015: "favor_15_3",
    5016: "favor_16_3",
    5017: "favor_17_3",
    5018: "favor_18_3",
    5019: "favor_19_3",
    5020: "favor_20_3",
    5021: "favor_21_3",
    5022: "favor_22_3",
    5023: "favor_23_3",
    5024: "favor_24_3",
    5025: "favor_25_3",
    5026: "favor_26_3",
    5027: "favor_27_3",
    5028: "favor_28_3",
    5029: "favor_29_3",
    5030: "favor_30_3",
    5031: "favor_31_3",
    5032: "favor_32_3",
    5033: "favor_33_3",
    5034: "favor_34_3",

    9999: "Secret",

    // Engrave materials: 10010T0C, T = tier - 1, C = colour
    10010001: "Red_1", 10010101: "Red_2", 10010201: "Red_3", 10010301: "Red_4",
    10010002: "Blue_1", 10010102: "Blue_2", 10010202: "Blue_3", 10010302: "Blue_4",
    10010003: "Yellow_1", 10010103: "Yellow_2", 10010203: "Yellow_3", 10010303: "Yellow_4",
    10010004: "Purple_1", 10010104: "Purple_2", 10010204: "Purple_3", 10010304: "Purple_4"
});

const additionalEquipMap = {
    1: "GXP_1", 2: "GXP_2", 3: "GXP_3", 4: "GXP_4",
    10: "T1_Spring", 11: "T2_Spring", 12: "T3_Spring", 13: "T4_Spring",
    20: "T1_Hammer", 21: "T2_Hammer", 22: "T3_Hammer", 23: "T4_Hammer",
    30: "T1_Barrel", 31: "T2_Barrel", 32: "T3_Barrel", 33: "T4_Barrel",
    40: "T1_Needle", 41: "T2_Needle", 42: "T3_Needle", 43: "T4_Needle",
    1001: "T2_Hat", 1002: "T3_Hat", 1003: "T4_Hat", 1004: "T5_Hat", 1005: "T6_Hat", 1006: "T7_Hat", 1007: "T8_Hat", 1008: "T9_Hat", 1009: "T10_Hat",
    2001: "T2_Gloves", 2002: "T3_Gloves", 2003: "T4_Gloves", 2004: "T5_Gloves", 2005: "T6_Gloves", 2006: "T7_Gloves", 2007: "T8_Gloves", 2008: "T9_Gloves", 2009: "T10_Gloves",
    3001: "T2_Shoes", 3002: "T3_Shoes", 3003: "T4_Shoes", 3004: "T5_Shoes", 3005: "T6_Shoes", 3006: "T7_Shoes", 3007: "T8_Shoes", 3008: "T9_Shoes", 3009: "T10_Shoes",
    4001: "T2_Bag", 4002: "T3_Bag", 4003: "T4_Bag", 4004: "T5_Bag", 4005: "T6_Bag", 4006: "T7_Bag", 4007: "T8_Bag", 4008: "T9_Bag", 4009: "T10_Bag",
    5001: "T2_Badge", 5002: "T3_Badge", 5003: "T4_Badge", 5004: "T5_Badge", 5005: "T6_Badge", 5006: "T7_Badge", 5007: "T8_Badge", 5008: "T9_Badge", 5009: "T10_Badge",
    6001: "T2_Hairpin", 6002: "T3_Hairpin", 6003: "T4_Hairpin", 6004: "T5_Hairpin", 6005: "T6_Hairpin", 6006: "T7_Hairpin", 6007: "T8_Hairpin", 6008: "T9_Hairpin", 6009: "T10_Hairpin",
    7001: "T2_Charm", 7002: "T3_Charm", 7003: "T4_Charm", 7004: "T5_Charm", 7005: "T6_Charm", 7006: "T7_Charm", 7007: "T8_Charm", 7008: "T9_Charm", 7009: "T10_Charm",
    8001: "T2_Watch", 8002: "T3_Watch", 8003: "T4_Watch", 8004: "T5_Watch", 8005: "T6_Watch", 8006: "T7_Watch", 8007: "T8_Watch", 8008: "T9_Watch", 8009: "T10_Watch",
    9001: "T2_Necklace", 9002: "T3_Necklace", 9003: "T4_Necklace", 9004: "T5_Necklace", 9005: "T6_Necklace", 9006: "T7_Necklace", 9007: "T8_Necklace", 9008: "T9_Necklace", 9009: "T10_Necklace",
    150028: "T2_SLC", 150029: "T3_SLC", 150030: "T4_SLC", 150031: "T5_SLC", 150032: "T6_SLC", 150033: "T7_SLC", 150041: "T8_SLC", 150045: "T9_SLC",
    501000: "UBP_Hat", 502000: "UBP_Gloves", 503000: "UBP_Shoes", 504000: "UBP_Bag", 505000: "UBP_Badge", 506000: "UBP_Hairpin", 507000: "UBP_Charm", 508000: "UBP_Watch", 509000: "UBP_Necklace",
};

const gearLookup = ["UBP_Hat", "UBP_Gloves", "UBP_Shoes", "UBP_Bag", "UBP_Badge", "UBP_Hairpin", "UBP_Charm", "UBP_Watch", "UBP_Necklace",
    "T2_SLC", "T3_SLC", "T4_SLC", "T5_SLC", "T6_SLC", "T7_SLC", "T8_SLC", "T9_SLC", "T10_SLC",
    "T2_Hat", "T2_Gloves", "T2_Shoes", "T2_Bag", "T2_Badge", "T2_Hairpin", "T2_Charm", "T2_Watch", "T2_Necklace",
    "T3_Hat", "T3_Gloves", "T3_Shoes", "T3_Bag", "T3_Badge", "T3_Hairpin", "T3_Charm", "T3_Watch", "T3_Necklace",
    "T4_Hat", "T4_Gloves", "T4_Shoes", "T4_Bag", "T4_Badge", "T4_Hairpin", "T4_Charm", "T4_Watch", "T4_Necklace",
    "T5_Hat", "T5_Gloves", "T5_Shoes", "T5_Bag", "T5_Badge", "T5_Hairpin", "T5_Charm", "T5_Watch", "T5_Necklace",
    "T6_Hat", "T6_Gloves", "T6_Shoes", "T6_Bag", "T6_Badge", "T6_Hairpin", "T6_Charm", "T6_Watch", "T6_Necklace",
    "T7_Hat", "T7_Gloves", "T7_Shoes", "T7_Bag", "T7_Badge", "T7_Hairpin", "T7_Charm", "T7_Watch", "T7_Necklace",
    "T8_Hat", "T8_Gloves", "T8_Shoes", "T8_Bag", "T8_Badge", "T8_Hairpin", "T8_Charm", "T8_Watch", "T8_Necklace",
    "T9_Hat", "T9_Gloves", "T9_Shoes", "T9_Bag", "T9_Badge", "T9_Hairpin", "T9_Charm", "T9_Watch", "T9_Necklace",
    "T10_Hat", "T10_Gloves", "T10_Shoes", "T10_Bag", "T10_Badge", "T10_Hairpin", "T10_Charm", "T10_Watch", "T10_Necklace"]

const ENGRAVE_MATERIAL_ID = /^10010[0-3]0[1-4]$/;
const ENGRAVE_MAX = 46;      // engrave level that unlocks EX 6
const EX_BASE_MAX = 5;
const EX_ENGRAVE_MAX = 6;

// Engrave material colour follows attack type; quantities are the same for everyone.
function getEngraveMaterials(charId) {
    const colour = { Explosion: 1, Mystic: 2, Pierce: 3, Sonic: 4 }[charlist?.[charId]?.BulletType];
    if (colour === undefined) return null;

    const id = tier => 10010000 + (tier - 1) * 100 + colour;
    return Array.from({ length: ENGRAVE_MAX }, (_, i) =>
        i < 9 ? [id(1)] : i < 24 ? [id(1), id(2)] : i < 39 ? [id(2), id(3)] : i < 45 ? [id(3), id(4)] : ["Eleph"]);
}

function hasEngrave(charId) {
    return getEngraveMaterials(charId) !== null;
}

// EX 6 exists only for students with a fifth EX material entry in students.min.json
function getExMax(charId) {
    const charObj = charlist?.[charId];
    const hasEx6 = charObj?.SkillExMaterial?.length >= 5 && charObj?.SkillExMaterialAmount?.length >= 5;
    return hasEx6 ? EX_ENGRAVE_MAX : EX_BASE_MAX;
}

function getEngraveMax(charId) {
    if (!hasEngrave(charId)) return 0;
    return getExMax(charId) == EX_ENGRAVE_MAX ? ENGRAVE_MAX : ENGRAVE_MAX - 1;
}

var rowColours = {
    "Red": "#ec7d7966", "Blue": "#9ebdfa66", "Yellow": "#f7e28866", "Purple": "#ca96e066",
    "Abydos": "#9ce4fc66", "Gehenna": "#ec7d7966", "Millennium": "#9ebdfa66", "Trinity": "#fcd19c66", "Hyakkiyako": "#f0a8c466", "Arius": "#dbdad85e",
    "Shanhaijing": "#b4feca66", "Red Winter": "#d98c9e66", "Valkyrie": "#a1a9e166", "Highlander": "#5A5770", "Wildhunt": "#5A5A46", "Odyssey": "#9ce4fc66", "Nebra": "#99919466", "Phaistos": "#fdf7e766", "Wolfsegg": "#93a5f266",
    "Nimrud": "#67e4ef66", "Mandragora": "#a1ede566", "Rohonc": "#c9ab9366", "Aether": "#ca96e066", "Antikythera": "#f7e28866",
    "Voynich": "#84b28066", "Haniwa": "#e7bef466", "Baghdad": "#d179a066", "Totem": "#b77e6166", "Fleece": "#fdf76966", "Okiku": "#ff88294a", "Atlantis": "#ecff2933",
    "Colgante": "#c2cdfe70", "Mystery": "#305c894a", "RomanDice": "#71bec566", "Quimbaya": "#e3df7466", "Rocket": "#c0f2f366", "Workbook": "#c2cdfe70", "favor": "#fdf7e766",
    "Gloves": "#84848436", "Bag": "#84848436", "Hairpin": "#84848436", "Watch": "#84848436"
};

const propertyColours = {
    "Explosion": "#ec242487", "Pierce": "#fff10099", "Piercing": "#fff10099", "Chemical": "#0A6E5F", "Mystic": "#1070a5c2", "Sonic": "#c246d79e",
    "LightArmor": "#ec242487", "HeavyArmor": "#fff10099", "CompositeArmor": "#0A6E5F", "Unarmed": "#1070a5c2", "ElasticArmor": "#c246d79e",
    "Striker": "#cc1a2587", "Special": "#006aff87",
    "Abydos": "#9ce4fc66", "Gehenna": "#ec7d7966", "Millennium": "#9ebdfa66", "Trinity": "#fcd19c66", "Hyakkiyako": "#f0a8c466",
    "Arius": "#dbdad85e", "Shanhaijing": "#b4feca66", "RedWinter": "#d98c9e66", "Valkyrie": "#a1a9e166", "Highlander": "#5A5770", "Wildhunt": "#5A5A46", "Odyssey": "#9ce4fc66"
}

const exportDataVersion = 2;
// perhaps need to move this to JSON file later lmao, is probably getting a bit big
// also perhaps later add functionality to set validation for a whole class of inputs rather than just invidually
class Student {

    constructor(characterInfo) {
        this.id = characterInfo.Id;
        this.name = characterInfo.Name;
        this.current = StudentInvestment.Default(characterInfo);
        this.target = StudentInvestment.DefaultTarget(characterInfo);
        this.eleph = ElephInfo.Default();
        this.enabled = true;
    }

    static FromVersion1Data(version1) {

        var student = new Student({
            Id: version1.id,
            Name: version1.name
        });
        student.enabled = version1.enabled;

        const props = ['level', 'bond', 'star', 'ue', 'ue_level', 'ex', 'basic', 'passive', 'sub', 'gear1', 'gear2', 'gear3', "bondgear", "potentialmaxhp", "potentialattack", "potentialhealpower", "engrave"]
        var cur = [];
        var tar = [];
        for (var prop of props) {
            cur.push(version1[prop]);
            tar.push(version1[prop + "_target"]);
        }

        student.current = new StudentInvestment(...cur);
        student.target = new StudentInvestment(...tar);

        return student;
    }
}

class ElephInfo {

    constructor(owned, unlocked, cost, purchasable, farm_nodes, node_refresh, use_eligma, use_shop) {
        this.owned = owned;
        this.unlocked = unlocked;
        this.cost = cost;
        this.purchasable = purchasable;
        this.farm_nodes = farm_nodes;
        this.node_refresh = node_refresh;
        this.use_eligma = use_eligma;
        this.use_shop = use_shop;
    }

    static Default() {
        var data = [
            0,
            true,
            1,
            20,
            0,
            false,
            false,
            false
        ];

        return new ElephInfo(...data);
    }
}

class StudentInvestment {

    constructor(level, bond, star, ue, ue_level, ex, basic, passive, sub, gear1, gear2, gear3, bondgear, potentialmaxhp, potentialattack, potentialhealpower, engrave) {
        this.level = level;
        this.bond = bond;
        this.star = star;
        this.ue = ue;
        this.ue_level = ue_level;
        this.ex = ex;
        this.basic = basic;
        this.passive = passive;
        this.sub = sub;
        this.gear1 = gear1;
        this.gear2 = gear2;
        this.gear3 = gear3;
        this.bondgear = bondgear;
        this.potentialmaxhp = potentialmaxhp;
        this.potentialattack = potentialattack;
        this.potentialhealpower = potentialhealpower;
        this.engrave = engrave;
    }

    static Default(characterInfo) {
        var data = [
            1,
            1,
            characterInfo?.StarGrade ?? 1,
            0,
            0,

            1,
            1,
            0,
            0,

            0,
            0,
            0,
            0,
            0,
            0,
            0,
            0
        ];

        return new StudentInvestment(...data);
    }

    static DefaultTarget(characterInfo) {
        var defaultTarget = StudentInvestment.Default(characterInfo);
        defaultTarget.ex = inputValidation.ex_target.default;
        defaultTarget.basic = inputValidation.basic_target.default;
        defaultTarget.passive = inputValidation.passive_target.default;
        defaultTarget.sub = inputValidation.sub_target.default;

        defaultTarget.bond = inputValidation.bond_target.default;
        defaultTarget.level = inputValidation.level_target.default;
        defaultTarget.star = characterInfo?.StarGrade ?? 1;
        defaultTarget.ue = 0;
        defaultTarget.ue_level = inputValidation.ue_level_target.default;

        defaultTarget.gear1 = inputValidation.gear1_target.default;
        defaultTarget.gear2 = inputValidation.gear2_target.default;
        defaultTarget.gear2 = inputValidation.gear2_target.default;

        defaultTarget.bondgear = inputValidation.bondgear_target.default;
        defaultTarget.potentialmaxhp = inputValidation.potentialmaxhp_target.default;
        defaultTarget.potentialattack = inputValidation.potentialattack_target.default;
        defaultTarget.potentialhealpower = inputValidation.potentialhealpower_target.default;

        defaultTarget.engrave = 0;

        return defaultTarget
    }
}
const inputValidation = {
    "level": {
        id: "input_level_current",
        location: "characterModal",
        min: "1",
        max: "90",
        default: "1",
        name: "Level",
        "navigation": "direct",
        "Down": "input_level_target",
        "Right": "input_level_target"
    },
    "level_target": {
        id: "input_level_target",
        location: "characterModal",
        min: "1",
        max: "90",
        default: "1",
        name: "Level Target",
        requisite: {
            "level": {
                type: "input",
                compare: "equal_greater",
                mode: "direct",
                sanitise: true
            }
        },
        "navigation": "direct",
        "Up": "input_level_current",
        "Left": "input_level_current",
        "Down": "input_ex_current",
        "Right": "input_bond_current"
    },
    "bulk-level": {
        id: "bulk-input_level_current",
        location: "bulkEditModal",
        min: "1",
        max: "90",
        default: "1",
        blankable: true,
        name: "Level",
        "navigation": "direct",
        "Down": "bulk-input_level_target",
        "Right": "bulk-input_level_target"
    },
    "bulk-level_target": {
        id: "bulk-input_level_target",
        location: "bulkEditModal",
        min: "1",
        max: "90",
        default: "1",
        blankable: true,
        name: "Level Target",
        requisite: {
            "bulk-level": {
                type: "input",
                compare: "equal_greater",
                mode: "direct",
                sanitise: true
            }
        },
        "navigation": "direct",
        "Up": "bulk-input_level_current",
        "Left": "bulk-input_level_current",
        "Down": "bulk-input_ex_current",
        "Right": "bulk-input_bond_current"
    },
    "ue_level": {
        id: "input_ue_level_current",
        location: "characterModal",
        min: "0",
        max: "60",
        default: "0",
        name: "UE Level",
        requisite: {
            "modalStars.ue": {
                type: "object",
                name: "Target UE Stars",
                compare: "equal_greater",
                mode: "threshold",
                sanitise: true,
                levels: [
                    {
                        required: "4",
                        max: "60"
                    },
                    {
                        required: "3",
                        max: "50"
                    },
                    {
                        required: "2",
                        max: "40"
                    },
                    {
                        required: "1",
                        max: "30"
                    },
                    {
                        max: "0"
                    }
                ]
            }
        },
        "navigation": "direct",
        "Up": "input_bond_target",
        "Left": "input_bond_target",
        "Down": "input_ue_level_target",
        "Right": "input_ue_level_target"
    },
    "ue_level_target": {
        id: "input_ue_level_target",
        location: "characterModal",
        min: "0",
        max: "60",
        default: "0",
        name: "UE Level Target",
        requisite: {
            "modalStars.ue_target": {
                type: "object",
                name: "Target UE Stars",
                compare: "equal_greater",
                mode: "threshold",
                sanitise: true,
                levels: [
                    {
                        required: "4",
                        max: "60"
                    },
                    {
                        required: "3",
                        max: "50"
                    },
                    {
                        required: "2",
                        max: "40"
                    },
                    {
                        required: "1",
                        max: "30"
                    },
                    {
                        max: "0"
                    }
                ]
            },
            "ue_level": {
                type: "input",
                compare: "equal_greater",
                mode: "direct",
                sanitise: true
            }
        },
        "navigation": "direct",
        "Up": "input_ue_level_current",
        "Left": "input_ue_level_current",
        "Down": "input_ex_current",
        "Right": "input_ex_current"
    },
    "bulk-ue_level": {
        id: "bulk-input_ue_level_current",
        location: "bulkEditModal",
        min: "0",
        max: "60",
        default: "0",
        blankable: true,
        name: "UE Level",
        requisite: {},
        "navigation": "direct",
        "Up": "bulk-input_bond_target",
        "Left": "bulk-input_bond_target",
        "Down": "bulk-input_ue_level_target",
        "Right": "bulk-input_ue_level_target"
    },
    "bulk-ue_level_target": {
        id: "bulk-input_ue_level_target",
        location: "bulkEditModal",
        min: "0",
        max: "60",
        default: "0",
        blankable: true,
        name: "UE Level Target",
        requisite: {
            "bulk-ue_level": {
                type: "input",
                compare: "equal_greater",
                mode: "direct",
                sanitise: true
            }
        },
        "navigation": "direct",
        "Up": "bulk-input_ue_level_current",
        "Left": "bulk-input_ue_level_current",
        "Down": "bulk-input_ex_current",
        "Right": "bulk-input_ex_current"
    },
    "bond": {
        id: "input_bond_current",
        location: "characterModal",
        min: "1",
        max: "100",
        default: "1",
        name: "Bond",
        requisite: {},
        "navigation": "direct",
        "Up": "input_level_target",
        "Left": "input_level_target",
        "Down": "input_bond_target",
        "Right": "input_bond_target"
    },
    "bond_target": {
        id: "input_bond_target",
        location: "characterModal",
        min: "1",
        max: "100",
        default: "1",
        name: "Bond Target",
        requisite: {
            "bond": {
                type: "input",
                compare: "equal_greater",
                mode: "direct",
                sanitise: true
            }
        },
        "navigation": "direct",
        "Up": "input_bond_current",
        "Left": "input_bond_current",
        "Down": "input_bondgear_current",
        "Right": "input_ue_level_current"
    },
    "bondgear": {
        id: "input_bondgear_current",
        location: "characterModal",
        min: "0",
        max: "2",
        default: "0",
        name: "Bondgear",
        requisite: {},
        "navigation": "direct",
        "Up": "input_bond_target",
        "Left": "input_bond_target",
        "Down": "input_bondgear_target",
        "Right": "input_bondgear_target"
    },
    "bondgear_target": {
        id: "input_bondgear_target",
        location: "characterModal",
        min: "0",
        max: "2",
        default: "0",
        name: "Bondgear Target",
        requisite: {
            "bondgear": {
                type: "input",
                compare: "equal_greater",
                mode: "direct",
                sanitise: true
            }
        },
        "navigation": "direct",
        "Up": "input_bondgear_current",
        "Left": "input_bondgear_current",
        "Down": "input_potentialmaxhp_current",
        "Right": "input_potentialmaxhp_current"
    },
    "potentialmaxhp": {
        id: "input_potentialmaxhp_current",
        location: "characterModal",
        min: "0",
        max: "25",
        default: "0",
        name: "Potentialattack",
        requisite: {},
        "navigation": "direct",
        "Up": "input_bondgear_target",
        "Left": "input_bondgear_target",
        "Down": "input_potentialmaxhp_target",
        "Right": "input_potentialmaxhp_target"
    },
    "potentialmaxhp_target": {
        id: "input_potentialmaxhp_target",
        location: "characterModal",
        min: "0",
        max: "25",
        default: "0",
        name: "Potentialmaxhp Target",
        requisite: {
            "potentialmaxhp": {
                type: "input",
                compare: "equal_greater",
                mode: "direct",
                sanitise: true
            }
        },
        "navigation": "direct",
        "Up": "input_potentialmaxhp_current",
        "Left": "input_potentialmaxhp_current",
        "Down": "input_potentialattack_current",
        "Right": "input_potentialattack_current"
    },
    "potentialattack": {
        id: "input_potentialattack_current",
        location: "characterModal",
        min: "0",
        max: "25",
        default: "0",
        name: "Potentialattack",
        requisite: {},
        "navigation": "direct",
        "Up": "input_potentialmaxhp_target",
        "Left": "input_potentialmaxhp_target",
        "Down": "input_potentialattack_target",
        "Right": "input_potentialattack_target"
    },
    "potentialattack_target": {
        id: "input_potentialattack_target",
        location: "characterModal",
        min: "0",
        max: "25",
        default: "0",
        name: "Potentialattack Target",
        requisite: {
            "potentialattack": {
                type: "input",
                compare: "equal_greater",
                mode: "direct",
                sanitise: true
            }
        },
        "navigation": "direct",
        "Up": "input_potentialattack_current",
        "Left": "input_potentialattack_current",
        "Down": "input_potentialhealpower_current",
        "Right": "input_potentialhealpower_current"
    },
    "potentialhealpower": {
        id: "input_potentialhealpower_current",
        location: "characterModal",
        min: "0",
        max: "25",
        default: "0",
        name: "Potentialhealpower",
        requisite: {},
        "navigation": "direct",
        "Up": "input_potentialattack_target",
        "Left": "input_potentialattack_target",
        "Down": "input_potentialhealpower_target",
        "Right": "input_potentialhealpower_target"
    },
    "potentialhealpower_target": {
        id: "input_potentialhealpower_target",
        location: "characterModal",
        min: "0",
        max: "25",
        default: "0",
        name: "Potentialhealpower Target",
        requisite: {
            "potentialhealpower": {
                type: "input",
                compare: "equal_greater",
                mode: "direct",
                sanitise: true
            }
        },
        "navigation": "direct",
        "Up": "input_potentialhealpower_current",
        "Left": "input_potentialhealpower_current",
        "Down": "input_ex_current",
        "Right": "input_ue_level_current"
    },
    "bulk-bond": {
        id: "bulk-input_bond_current",
        location: "bulkEditModal",
        min: "1",
        max: "100",
        default: "1",
        blankable: true,
        name: "Bond",
        requisite: {},
        "navigation": "direct",
        "Up": "bulk-input_level_target",
        "Left": "bulk-input_level_target",
        "Down": "bulk-input_bond_target",
        "Right": "bulk-input_bond_target"
    },
    "bulk-bond_target": {
        id: "bulk-input_bond_target",
        location: "bulkEditModal",
        min: "1",
        max: "100",
        default: "1",
        blankable: true,
        name: "Bond Target",
        requisite: {
            "bulk-bond": {
                type: "input",
                compare: "equal_greater",
                mode: "direct",
                sanitise: true
            }
        },
        "navigation": "direct",
        "Up": "bulk-input_bond_current",
        "Left": "bulk-input_bond_current",
        "Down": "bulk-input_ex_current",
        "Right": "bulk-input_ue_level_current"
    },
    "engrave": {
        id: "input_engrave_current",
        location: "characterModal",
        min: "0",
        max: "46",
        default: "0",
        name: "Engrave",
        "navigation": "direct",
        "Up": "input_level_target",
        "Left": "input_level_target",
        "Down": "input_engrave_target",
        "Right": "input_ex_current"
    },
    "engrave_target": {
        id: "input_engrave_target",
        location: "characterModal",
        min: "0",
        max: "46",
        default: "0",
        name: "Engrave Target",
        requisite: {
            "engrave": { type: "input", compare: "equal_greater", mode: "direct", sanitise: true }
        },
        "navigation": "direct",
        "Up": "input_engrave_current",
        "Left": "input_engrave_current",
        "Down": "input_ex_current",
        "Right": "input_ex_target"
    },
    "ex": {
        id: "input_ex_current",
        location: "characterModal",
        min: "1",
        max: "5",
        default: "1",
        name: "EX",
        "navigation": "direct",
        "Up": "input_level_target",
        "Left": "input_level_target",
        "Down": "input_ex_target",
        "Right": "input_basic_current"
    },
    "ex_target": {
        id: "input_ex_target",
        location: "characterModal",
        min: "1",
        max: "5",
        default: "1",
        name: "EX Target",
        requisite: {
            "ex": {
                type: "input",
                compare: "equal_greater",
                mode: "direct",
                sanitise: true
            }
        },
        "navigation": "direct",
        "Up": "input_ex_current",
        "Left": "input_sub_current",
        "Down": "input_basic_current",
        "Right": "input_basic_target"
    },
    "bulk-ex": {
        id: "bulk-input_ex_current",
        location: "bulkEditModal",
        min: "1",
        max: "6",
        default: "1",
        blankable: true,
        name: "EX",
        "navigation": "direct",
        "Up": "bulk-input_level_target",
        "Left": "bulk-input_level_target",
        "Down": "bulk-input_ex_target",
        "Right": "bulk-input_basic_current"
    },
    "bulk-engrave": {
        id: "bulk-input_engrave_current",
        location: "bulkEditModal",
        min: "0",
        max: "46",
        default: "0",
        blankable: true,
        name: "Engrave",
        requisite: {},
    },
    "bulk-engrave_target": {
        id: "bulk-input_engrave_target",
        location: "bulkEditModal",
        min: "0",
        max: "46",
        default: "0",
        blankable: true,
        name: "Engrave Target",
        requisite: {
            "bulk-engrave": { type: "input", compare: "equal_greater", mode: "direct", sanitise: true }
        },
    },
    "bulk-bondgear": {
        id: "bulk-input_bondgear_current",
        location: "bulkEditModal",
        min: "0",
        max: "2",
        default: "0",
        blankable: true,
        name: "Bondgear",
        requisite: {},
    },
    "bulk-bondgear_target": {
        id: "bulk-input_bondgear_target",
        location: "bulkEditModal",
        min: "0",
        max: "2",
        default: "0",
        blankable: true,
        name: "Bondgear Target",
        requisite: {
            "bulk-bondgear": { type: "input", compare: "equal_greater", mode: "direct", sanitise: true }
        },
    },
    "bulk-potentialmaxhp": {
        id: "bulk-input_potentialmaxhp_current",
        location: "bulkEditModal",
        min: "0",
        max: "25",
        default: "0",
        blankable: true,
        name: "HP Limit Break",
        requisite: {},
    },
    "bulk-potentialmaxhp_target": {
        id: "bulk-input_potentialmaxhp_target",
        location: "bulkEditModal",
        min: "0",
        max: "25",
        default: "0",
        blankable: true,
        name: "HP Limit Break Target",
        requisite: {
            "bulk-potentialmaxhp": { type: "input", compare: "equal_greater", mode: "direct", sanitise: true }
        },
    },
    "bulk-potentialattack": {
        id: "bulk-input_potentialattack_current",
        location: "bulkEditModal",
        min: "0",
        max: "25",
        default: "0",
        blankable: true,
        name: "ATK Limit Break",
        requisite: {},
    },
    "bulk-potentialattack_target": {
        id: "bulk-input_potentialattack_target",
        location: "bulkEditModal",
        min: "0",
        max: "25",
        default: "0",
        blankable: true,
        name: "ATK Limit Break Target",
        requisite: {
            "bulk-potentialattack": { type: "input", compare: "equal_greater", mode: "direct", sanitise: true }
        },
    },
    "bulk-potentialhealpower": {
        id: "bulk-input_potentialhealpower_current",
        location: "bulkEditModal",
        min: "0",
        max: "25",
        default: "0",
        blankable: true,
        name: "Heal Limit Break",
        requisite: {},
    },
    "bulk-potentialhealpower_target": {
        id: "bulk-input_potentialhealpower_target",
        location: "bulkEditModal",
        min: "0",
        max: "25",
        default: "0",
        blankable: true,
        name: "Heal Limit Break Target",
        requisite: {
            "bulk-potentialhealpower": { type: "input", compare: "equal_greater", mode: "direct", sanitise: true }
        },
    },
    "bulk-ex_target": {
        id: "bulk-input_ex_target",
        location: "bulkEditModal",
        min: "1",
        max: "6",
        default: "1",
        blankable: true,
        name: "EX Target",
        requisite: {
            "bulk-ex": {
                type: "input",
                compare: "equal_greater",
                mode: "direct",
                sanitise: true
            }
        },
        "navigation": "direct",
        "Up": "bulk-input_ex_current",
        "Left": "bulk-input_sub_current",
        "Down": "bulk-input_basic_current",
        "Right": "bulk-input_basic_target"
    },
    "basic": {
        id: "input_basic_current",
        location: "characterModal",
        min: "1",
        max: "10",
        default: "1",
        name: "Basic",
        "navigation": "direct",
        "Up": "input_ex_target",
        "Left": "input_ex_current",
        "Down": "input_basic_target",
        "Right": "input_enhanced_current"
    },
    "basic_target": {
        id: "input_basic_target",
        location: "characterModal",
        min: "1",
        max: "10",
        default: "1",
        name: "Basic Target",
        requisite: {
            "basic": {
                type: "input",
                compare: "equal_greater",
                mode: "direct",
                sanitise: true
            }
        },
        "navigation": "direct",
        "Up": "input_basic_current",
        "Left": "input_ex_target",
        "Down": "input_enhanced_current",
        "Right": "input_enhanced_target"
    },
    "bulk-basic": {
        id: "bulk-input_basic_current",
        location: "bulkEditModal",
        min: "1",
        max: "10",
        default: "1",
        blankable: true,
        name: "Basic",
        "navigation": "direct",
        "Up": "bulk-input_ex_target",
        "Left": "bulk-input_ex_current",
        "Down": "bulk-input_basic_target",
        "Right": "bulk-input_enhanced_current"
    },
    "bulk-basic_target": {
        id: "bulk-input_basic_target",
        location: "bulkEditModal",
        min: "1",
        max: "10",
        default: "1",
        blankable: true,
        name: "Basic Target",
        requisite: {
            "bulk-basic": {
                type: "input",
                compare: "equal_greater",
                mode: "direct",
                sanitise: true
            }
        },
        "navigation": "direct",
        "Up": "bulk-input_basic_current",
        "Left": "bulk-input_ex_target",
        "Down": "bulk-input_enhanced_current",
        "Right": "bulk-input_enhanced_target"
    },
    "passive": {
        id: "input_enhanced_current",
        location: "characterModal",
        min: "0",
        max: "10",
        default: "0",
        name: "Enhanced",
        requisite: {},
        "navigation": "direct",
        "Up": "input_basic_target",
        "Left": "input_basic_current",
        "Down": "input_enhanced_target",
        "Right": "input_sub_current"
    },
    "passive_target": {
        id: "input_enhanced_target",
        location: "characterModal",
        min: "0",
        max: "10",
        default: "0",
        name: "Enhanced Target",
        requisite: {
            "passive": {
                type: "input",
                compare: "equal_greater",
                mode: "direct",
                sanitise: true
            }
        },
        "navigation": "direct",
        "Up": "input_enhanced_current",
        "Left": "input_basic_target",
        "Down": "input_sub_current",
        "Right": "input_sub_target"
    },
    "bulk-passive": {
        id: "bulk-input_enhanced_current",
        location: "bulkEditModal",
        min: "0",
        max: "10",
        default: "0",
        blankable: true,
        name: "Enhanced",
        requisite: {},
        "navigation": "direct",
        "Up": "bulk-input_basic_target",
        "Left": "bulk-input_basic_current",
        "Down": "bulk-input_enhanced_target",
        "Right": "bulk-input_sub_current"
    },
    "bulk-passive_target": {
        id: "bulk-input_enhanced_target",
        location: "bulkEditModal",
        min: "0",
        max: "10",
        default: "0",
        blankable: true,
        name: "Enhanced Target",
        requisite: {
            "bulk-passive": {
                type: "input",
                compare: "equal_greater",
                mode: "direct",
                sanitise: true
            }
        },
        "navigation": "direct",
        "Up": "bulk-input_enhanced_current",
        "Left": "bulk-input_basic_target",
        "Down": "bulk-input_sub_current",
        "Right": "bulk-input_sub_target"
    },
    "sub": {
        id: "input_sub_current",
        location: "characterModal",
        min: "0",
        max: "10",
        default: "0",
        name: "Sub",
        requisite: {},
        "navigation": "direct",
        "Up": "input_enhanced_target",
        "Left": "input_enhanced_current",
        "Down": "input_sub_target",
        "Right": "input_ex_target"
    },
    "sub_target": {
        id: "input_sub_target",
        location: "characterModal",
        min: "0",
        max: "10",
        default: "0",
        name: "Sub Target",
        requisite: {
            "sub": {
                type: "input",
                compare: "equal_greater",
                mode: "direct",
                sanitise: true
            }
        },
        "navigation": "direct",
        "Up": "input_sub_current",
        "Left": "input_enhanced_target",
        "Down": "input_gear1_current",
        "Right": "input_gear1_current"
    },
    "bulk-sub": {
        id: "bulk-input_sub_current",
        location: "bulkEditModal",
        min: "0",
        max: "10",
        default: "0",
        blankable: true,
        name: "Sub",
        requisite: {},
        "navigation": "direct",
        "Up": "bulk-input_enhanced_target",
        "Left": "bulk-input_enhanced_current",
        "Down": "bulk-input_sub_target",
        "Right": "bulk-input_ex_target"
    },
    "bulk-sub_target": {
        id: "bulk-input_sub_target",
        location: "bulkEditModal",
        min: "0",
        max: "10",
        default: "0",
        blankable: true,
        name: "Sub Target",
        requisite: {
            "bulk-sub": {
                type: "input",
                compare: "equal_greater",
                mode: "direct",
                sanitise: true
            }
        },
        "navigation": "direct",
        "Up": "bulk-input_sub_current",
        "Left": "bulk-input_enhanced_target",
        "Down": "bulk-input_gear1_current",
        "Right": "bulk-input_gear1_current"
    },
    "gear1": {
        id: "input_gear1_current",
        location: "characterModal",
        min: "0",
        max: "10",
        default: "0",
        name: "Gear 1",
        "navigation": "direct",
        "Up": "input_sub_target",
        "Left": "input_sub_target",
        "Down": "input_gear1_target",
        "Right": "input_gear2_current"
    },
    "gear1_target": {
        id: "input_gear1_target",
        location: "characterModal",
        min: "0",
        max: "10",
        default: "0",
        name: "Gear 1 Target",
        requisite: {
            "gear1": {
                type: "input",
                compare: "equal_greater",
                mode: "direct",
                sanitise: true
            }
        },
        "navigation": "direct",
        "Up": "input_gear1_current",
        "Left": "input_gear3_current",
        "Down": "input_gear2_current",
        "Right": "input_gear2_target"
    },
    "bulk-gear1": {
        id: "bulk-input_gear1_current",
        location: "bulkEditModal",
        min: "0",
        max: "10",
        default: "0",
        blankable: true,
        name: "Gear 1",
        "navigation": "direct",
        "Up": "bulk-input_sub_target",
        "Left": "bulk-input_sub_target",
        "Down": "bulk-input_gear1_target",
        "Right": "bulk-input_gear2_current"
    },
    "bulk-gear1_target": {
        id: "bulk-input_gear1_target",
        location: "bulkEditModal",
        min: "0",
        max: "10",
        default: "0",
        blankable: true,
        name: "Gear 1 Target",
        requisite: {
            "bulk-gear1": {
                type: "input",
                compare: "equal_greater",
                mode: "direct",
                sanitise: true
            }
        },
        "navigation": "direct",
        "Up": "bulk-input_gear1_current",
        "Left": "bulk-input_gear3_current",
        "Down": "bulk-input_gear2_current",
        "Right": "bulk-input_gear2_target"
    },
    "gear2": {
        id: "input_gear2_current",
        location: "characterModal",
        min: "0",
        max: "10",
        default: "0",
        name: "Gear 2",
        requisite: {},
        "navigation": "direct",
        "Up": "input_gear1_target",
        "Left": "input_gear1_current",
        "Down": "input_gear2_target",
        "Right": "input_gear3_current"
    },
    "gear2_target": {
        id: "input_gear2_target",
        location: "characterModal",
        min: "0",
        max: "10",
        default: "0",
        name: "Gear 2 Target",
        requisite: {
            "gear2": {
                type: "input",
                compare: "equal_greater",
                mode: "direct",
                sanitise: true
            }
        },
        "navigation": "direct",
        "Up": "input_gear2_current",
        "Left": "input_gear1_target",
        "Down": "input_gear3_current",
        "Right": "input_gear3_target"
    },
    "bulk-gear2": {
        id: "bulk-input_gear2_current",
        location: "bulkEditModal",
        min: "0",
        max: "10",
        default: "0",
        blankable: true,
        name: "Gear 2",
        requisite: {},
        "navigation": "direct",
        "Up": "bulk-input_gear1_target",
        "Left": "bulk-input_gear1_current",
        "Down": "bulk-input_gear2_target",
        "Right": "bulk-input_gear3_current"
    },
    "bulk-gear2_target": {
        id: "bulk-input_gear2_target",
        location: "bulkEditModal",
        min: "0",
        max: "10",
        default: "0",
        blankable: true,
        name: "Gear 2 Target",
        requisite: {
            "bulk-gear2": {
                type: "input",
                compare: "equal_greater",
                mode: "direct",
                sanitise: true
            }
        },
        "navigation": "direct",
        "Up": "bulk-input_gear2_current",
        "Left": "bulk-input_gear1_target",
        "Down": "bulk-input_gear3_current",
        "Right": "bulk-input_gear3_target"
    },
    "gear3": {
        id: "input_gear3_current",
        location: "characterModal",
        min: "0",
        max: "10",
        default: "0",
        name: "Gear 3",
        requisite: {
            // "level_target": {
            //     type: "input",
            //     name: "Level Target",
            //     compare: "equal_greater",
            //     mode: "threshold",
            //     sanitise: true,
            //     levels: [
            //         {
            //             required: "35",
            //             max: "7"
            //         },
            //         {
            //             max: "0"
            //         }
            //     ]
            // }
        },
        "navigation": "direct",
        "Up": "input_gear2_target",
        "Left": "input_gear2_current",
        "Down": "input_gear3_target",
        "Right": "input_gear1_target"
    },
    "gear3_target": {
        id: "input_gear3_target",
        location: "characterModal",
        min: "0",
        max: "10",
        default: "0",
        name: "Gear 3 Target",
        requisite: {
            // "level_target": {
            //     type: "input",
            //     name: "Level Target",
            //     compare: "equal_greater",
            //     mode: "threshold",
            //     sanitise: true,
            //     levels: [
            //         {
            //             required: "35",
            //             max: "7"
            //         },
            //         {
            //             max: "0"
            //         }
            //     ]
            // },
            "gear3": {
                type: "input",
                compare: "equal_greater",
                mode: "direct",
                sanitise: true
            }
        },
        "navigation": "direct",
        "Up": "input_gear3_current",
        "Left": "input_gear2_target",
        "Down": "input_ue_level_current"
    },
    "bulk-gear3": {
        id: "bulk-input_gear3_current",
        location: "bulkEditModal",
        min: "0",
        max: "10",
        default: "0",
        blankable: true,
        name: "Gear 3",
        requisite: {},
        "navigation": "direct",
        "Up": "bulk-input_gear2_target",
        "Left": "bulk-input_gear2_current",
        "Down": "bulk-input_gear3_target",
        "Right": "bulk-input_gear1_target"
    },
    "bulk-gear3_target": {
        id: "bulk-input_gear3_target",
        location: "bulkEditModal",
        min: "0",
        max: "10",
        default: "0",
        blankable: true,
        name: "Gear 3 Target",
        requisite: {
            "bulk-gear3": {
                type: "input",
                compare: "equal_greater",
                mode: "direct",
                sanitise: true
            }
        },
        "navigation": "direct",
        "Up": "bulk-input_gear3_current",
        "Left": "bulk-input_gear2_target",
        "Down": "bulk-input_ue_level_current"
    },
    // engrave inputs (gear window): Tab and arrows loop among themselves
    ...Object.fromEntries(
        ["Red", "Blue", "Yellow", "Purple"]
            .flatMap(colour => [1, 2, 3, 4].map(tier => `input-${colour}_${tier}`))
            .map((id, index, order) => [
                id.slice("input-".length),
                {
                    id: id,
                    location: "gearModal",
                    min: "0",
                    max: "99999",
                    navigation: "gearTable",
                    Left: order[(index + order.length - 1) % order.length],
                    Right: order[(index + 1) % order.length],
                    Up: order[(index + order.length - 8) % order.length],
                    Down: order[(index + 8) % order.length]
                }
            ])
    ),
    ...Object.fromEntries(
        [
            "BD_1_Hyakkiyako",
            "BD_2_Hyakkiyako",
            "BD_3_Hyakkiyako",
            "BD_4_Hyakkiyako",

            "BD_1_RedWinter",
            "BD_2_RedWinter",
            "BD_3_RedWinter",
            "BD_4_RedWinter",

            "BD_1_Trinity",
            "BD_2_Trinity",
            "BD_3_Trinity",
            "BD_4_Trinity",

            "BD_1_Gehenna",
            "BD_2_Gehenna",
            "BD_3_Gehenna",
            "BD_4_Gehenna",

            "BD_1_Abydos",
            "BD_2_Abydos",
            "BD_3_Abydos",
            "BD_4_Abydos",

            "BD_1_Millennium",
            "BD_2_Millennium",
            "BD_3_Millennium",
            "BD_4_Millennium",

            "BD_1_Arius",
            "BD_2_Arius",
            "BD_3_Arius",
            "BD_4_Arius",

            "BD_1_Shanhaijing",
            "BD_2_Shanhaijing",
            "BD_3_Shanhaijing",
            "BD_4_Shanhaijing",

            "BD_1_Valkyrie",
            "BD_2_Valkyrie",
            "BD_3_Valkyrie",
            "BD_4_Valkyrie",

            "BD_1_Highlander",
            "BD_2_Highlander",
            "BD_3_Highlander",
            "BD_4_Highlander",

            "BD_1_Wildhunt",
            "BD_2_Wildhunt",
            "BD_3_Wildhunt",
            "BD_4_Wildhunt",

            "BD_1_Odyssey",
            "BD_2_Odyssey",
            "BD_3_Odyssey",
            "BD_4_Odyssey",

            "TN_1_Hyakkiyako",
            "TN_2_Hyakkiyako",
            "TN_3_Hyakkiyako",
            "TN_4_Hyakkiyako",

            "TN_1_RedWinter",
            "TN_2_RedWinter",
            "TN_3_RedWinter",
            "TN_4_RedWinter",

            "TN_1_Trinity",
            "TN_2_Trinity",
            "TN_3_Trinity",
            "TN_4_Trinity",

            "TN_1_Gehenna",
            "TN_2_Gehenna",
            "TN_3_Gehenna",
            "TN_4_Gehenna",

            "TN_1_Abydos",
            "TN_2_Abydos",
            "TN_3_Abydos",
            "TN_4_Abydos",

            "TN_1_Millennium",
            "TN_2_Millennium",
            "TN_3_Millennium",
            "TN_4_Millennium",

            "TN_1_Arius",
            "TN_2_Arius",
            "TN_3_Arius",
            "TN_4_Arius",

            "TN_1_Shanhaijing",
            "TN_2_Shanhaijing",
            "TN_3_Shanhaijing",
            "TN_4_Shanhaijing",

            "TN_1_Valkyrie",
            "TN_2_Valkyrie",
            "TN_3_Valkyrie",
            "TN_4_Valkyrie",

            "TN_1_Highlander",
            "TN_2_Highlander",
            "TN_3_Highlander",
            "TN_4_Highlander",

            "TN_1_Wildhunt",
            "TN_2_Wildhunt",
            "TN_3_Wildhunt",
            "TN_4_Wildhunt",

            "TN_1_Odyssey",
            "TN_2_Odyssey",
            "TN_3_Odyssey",
            "TN_4_Odyssey",

            "Nebra_1",
            "Nebra_2",
            "Nebra_3",
            "Nebra_4",
            "Phaistos_1",
            "Phaistos_2",
            "Phaistos_3",
            "Phaistos_4",
            "Wolfsegg_1",
            "Wolfsegg_2",
            "Wolfsegg_3",
            "Wolfsegg_4",
            "Nimrud_1",
            "Nimrud_2",
            "Nimrud_3",
            "Nimrud_4",
            "Mandragora_1",
            "Mandragora_2",
            "Mandragora_3",
            "Mandragora_4",
            "Rohonc_1",
            "Rohonc_2",
            "Rohonc_3",
            "Rohonc_4",
            "Aether_1",
            "Aether_2",
            "Aether_3",
            "Aether_4",
            "Antikythera_1",
            "Antikythera_2",
            "Antikythera_3",
            "Antikythera_4",
            "Voynich_1",
            "Voynich_2",
            "Voynich_3",
            "Voynich_4",
            "Haniwa_1",
            "Haniwa_2",
            "Haniwa_3",
            "Haniwa_4",
            "Totem_1",
            "Totem_2",
            "Totem_3",
            "Totem_4",
            "Baghdad_1",
            "Baghdad_2",
            "Baghdad_3",
            "Baghdad_4",
            "Fleece_1",
            "Fleece_2",
            "Fleece_3",
            "Fleece_4",
            "Okiku_1",
            "Okiku_2",
            "Okiku_3",
            "Okiku_4",
            "Colgante_1",
            "Colgante_2",
            "Colgante_3",
            "Colgante_4",
            "Atlantis_1",
            "Atlantis_2",
            "Atlantis_3",
            "Atlantis_4",
            "RomanDice_1",
            "RomanDice_2",
            "RomanDice_3",
            "RomanDice_4",
            "Quimbaya_1",
            "Quimbaya_2",
            "Quimbaya_3",
            "Quimbaya_4",
            "Rocket_1",
            "Rocket_2",
            "Rocket_3",
            "Rocket_4",
            "Mystery_1",
            "Mystery_2",
            "Mystery_3",
            "Mystery_4",

            "Workbook_potentialmaxhp_3",
            "Workbook_potentialattack_3",
            "Workbook_potentialhealpower_3",

            "favor_0_3",
            "favor_1_3",
            "favor_2_3",
            "favor_3_3",
            "favor_4_3",
            "favor_5_3",
            "favor_6_3",
            "favor_7_3",
            "favor_8_3",
            "favor_9_3",
            "favor_10_3",
            "favor_11_3",
            "favor_12_3",
            "favor_13_3",
            "favor_14_3",
            "favor_15_3",
            "favor_16_3",
            "favor_17_3",
            "favor_18_3",
            "favor_19_3",
            "favor_20_3",
            "favor_21_3",
            "favor_22_3",
            "favor_23_3",
            "favor_24_3",
            "favor_25_3",
            "favor_26_3",
            "favor_27_3",
            "favor_28_3",
            "favor_29_3",
            "favor_30_3",
            "favor_31_3",
            "favor_32_3",
            "favor_33_3",
            "favor_34_3",
        ].map((name, index, order) => [
            name,
            {
                id: `input-${name}`,
                location: "resourceModal",
                min: "0",
                max: "99999",
                navigation: "resourceTable",
                ...(index > 0
                    ? { Left: `input-${order[index - 1]}` }
                    : { Left: "input-favor_34_3" }),
                ...(index < order.length - 1
                    ? { Right: `input-${order[index + 1]}` }
                    : { Right: "input-BD_1_Hyakkiyako" })
            }
        ])
    ),
    "Credit": {
        "id": "input-Credit",
        "location": "resourceModal",
        "min": "0",
        "max": "1000000000000",
        "navigation": "direct",
        "Right": "input-XP_1",
        "Down": "input-XP_1"
    },
    "Secret": {
        "id": "input-Secret",
        "location": "resourceModal",
        "min": "0",
        "max": "99999",
        "navigation": "direct",
        "Left": "input-XP_1",
        "Up": "input-XP_1"
    },
    "XP_4": {
        "id": "input-XP_4",
        "location": "resourceModal",
        "min": "0",
        "max": "999999",
        "navigation": "direct",
        "Right": "input-Secret",
        "Left": "input-XP_3",
        "Up": "input-Credit",
        "Down": "input-Secret"
    },
    "XP_3": {
        "id": "input-XP_3",
        "location": "resourceModal",
        "min": "0",
        "max": "999999",
        "navigation": "direct",
        "Right": "input-XP_4",
        "Left": "input-XP_2",
        "Up": "input-Credit",
        "Down": "input-XP_4"
    },
    "XP_2": {
        "id": "input-XP_2",
        "location": "resourceModal",
        "min": "0",
        "max": "999999",
        "navigation": "direct",
        "Right": "input-XP_3",
        "Left": "input-XP_1",
        "Up": "input-Credit",
        "Down": "input-XP_3"
    },
    "XP_1": {
        "id": "input-XP_1",
        "location": "resourceModal",
        "min": "0",
        "max": "999999",
        "navigation": "direct",
        "Right": "input-XP_2",
        "Left": "input-Credit",
        "Up": "input-Credit",
        "Down": "input-XP_2"
    },
    "T2_SLC": {
        "id": "input-T2_SLC",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable",
        "Left": "input-T10_SLC"
    },
    "T3_SLC": {
        "id": "input-T3_SLC",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T4_SLC": {
        "id": "input-T4_SLC",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T5_SLC": {
        "id": "input-T5_SLC",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T6_SLC": {
        "id": "input-T6_SLC",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T7_SLC": {
        "id": "input-T7_SLC",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T8_SLC": {
        "id": "input-T8_SLC",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T9_SLC": {
        "id": "input-T9_SLC",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T10_SLC": {
        "id": "input-T10_SLC",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable",
        "Right": "input-T2_SLC"
    },
    "UBP_Hat": {
        "id": "input-UBP_Hat",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable",
        "Left": "input-T10_Necklace",
        "Right": "input-UBP_Gloves"
    },
    "UBP_Gloves": {
        "id": "input-UBP_Gloves",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable",
        "Left": "input-UBP_Hat",
        "Right": "input-UBP_Shoes"
    },
    "UBP_Shoes": {
        "id": "input-UBP_Shoes",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable",
        "Left": "input-UBP_Gloves",
        "Right": "input-UBP_Bag"
    },
    "UBP_Bag": {
        "id": "input-UBP_Bag",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable",
        "Left": "input-UBP_Shoes",
        "Right": "input-UBP_Badge"
    },
    "UBP_Badge": {
        "id": "input-UBP_Badge",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable",
        "Left": "input-UBP_Bag",
        "Right": "input-UBP_Hairpin"
    },
    "UBP_Hairpin": {
        "id": "input-UBP_Hairpin",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable",
        "Left": "input-UBP_Badge",
        "Right": "input-UBP_Charm"
    },
    "UBP_Charm": {
        "id": "input-UBP_Charm",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable",
        "Left": "input-UBP_Hairpin",
        "Right": "input-UBP_Watch"
    },
    "UBP_Watch": {
        "id": "input-UBP_Watch",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable",
        "Left": "input-UBP_Charm",
        "Right": "input-UBP_Necklace"
    },
    "UBP_Necklace": {
        "id": "input-UBP_Necklace",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable",
        "Left": "input-UBP_Watch",
        "Right": "input-T2_Hat"
    },
    "T2_Hat": {
        "id": "input-T2_Hat",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable",
        "Left": "input-UBP_Necklace"
    },
    "T2_Gloves": {
        "id": "input-T2_Gloves",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable",
        "Left": "input-T10_Hat"
    },
    "T2_Shoes": {
        "id": "input-T2_Shoes",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable",
        "Left": "input-T10_Gloves"
    },
    "T2_Bag": {
        "id": "input-T2_Bag",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable",
        "Left": "input-T10_Shoes"
    },
    "T2_Badge": {
        "id": "input-T2_Badge",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable",
        "Left": "input-T10_Bag"
    },
    "T2_Hairpin": {
        "id": "input-T2_Hairpin",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable",
        "Left": "input-T10_Badge"
    },
    "T2_Charm": {
        "id": "input-T2_Charm",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable",
        "Left": "input-T10_Hairpin"
    },
    "T2_Watch": {
        "id": "input-T2_Watch",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable",
        "Left": "input-T10_Charm"
    },
    "T2_Necklace": {
        "id": "input-T2_Necklace",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable",
        "Left": "input-T10_Watch"
    },
    "T3_Hat": {
        "id": "input-T3_Hat",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T3_Gloves": {
        "id": "input-T3_Gloves",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T3_Shoes": {
        "id": "input-T3_Shoes",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T3_Bag": {
        "id": "input-T3_Bag",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T3_Badge": {
        "id": "input-T3_Badge",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T3_Hairpin": {
        "id": "input-T3_Hairpin",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T3_Charm": {
        "id": "input-T3_Charm",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T3_Watch": {
        "id": "input-T3_Watch",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T3_Necklace": {
        "id": "input-T3_Necklace",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T4_Hat": {
        "id": "input-T4_Hat",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T4_Gloves": {
        "id": "input-T4_Gloves",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T4_Shoes": {
        "id": "input-T4_Shoes",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T4_Bag": {
        "id": "input-T4_Bag",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T4_Badge": {
        "id": "input-T4_Badge",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T4_Hairpin": {
        "id": "input-T4_Hairpin",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T4_Charm": {
        "id": "input-T4_Charm",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T4_Watch": {
        "id": "input-T4_Watch",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T4_Necklace": {
        "id": "input-T4_Necklace",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T5_Hat": {
        "id": "input-T5_Hat",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T5_Gloves": {
        "id": "input-T5_Gloves",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T5_Shoes": {
        "id": "input-T5_Shoes",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T5_Bag": {
        "id": "input-T5_Bag",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T5_Badge": {
        "id": "input-T5_Badge",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T5_Hairpin": {
        "id": "input-T5_Hairpin",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T5_Charm": {
        "id": "input-T5_Charm",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T5_Watch": {
        "id": "input-T5_Watch",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T5_Necklace": {
        "id": "input-T5_Necklace",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T6_Hat": {
        "id": "input-T6_Hat",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T6_Gloves": {
        "id": "input-T6_Gloves",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T6_Shoes": {
        "id": "input-T6_Shoes",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T6_Bag": {
        "id": "input-T6_Bag",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T6_Badge": {
        "id": "input-T6_Badge",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T6_Hairpin": {
        "id": "input-T6_Hairpin",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T6_Charm": {
        "id": "input-T6_Charm",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T6_Watch": {
        "id": "input-T6_Watch",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T6_Necklace": {
        "id": "input-T6_Necklace",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T7_Hat": {
        "id": "input-T7_Hat",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T7_Gloves": {
        "id": "input-T7_Gloves",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T7_Shoes": {
        "id": "input-T7_Shoes",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T7_Bag": {
        "id": "input-T7_Bag",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T7_Badge": {
        "id": "input-T7_Badge",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T7_Hairpin": {
        "id": "input-T7_Hairpin",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T7_Charm": {
        "id": "input-T7_Charm",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T7_Watch": {
        "id": "input-T7_Watch",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T7_Necklace": {
        "id": "input-T7_Necklace",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T8_Hat": {
        "id": "input-T8_Hat",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T8_Gloves": {
        "id": "input-T8_Gloves",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T8_Shoes": {
        "id": "input-T8_Shoes",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T8_Bag": {
        "id": "input-T8_Bag",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T8_Badge": {
        "id": "input-T8_Badge",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T8_Hairpin": {
        "id": "input-T8_Hairpin",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T8_Charm": {
        "id": "input-T8_Charm",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T8_Watch": {
        "id": "input-T8_Watch",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T8_Necklace": {
        "id": "input-T8_Necklace",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T9_Hat": {
        "id": "input-T9_Hat",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T9_Gloves": {
        "id": "input-T9_Gloves",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T9_Shoes": {
        "id": "input-T9_Shoes",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T9_Bag": {
        "id": "input-T9_Bag",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T9_Badge": {
        "id": "input-T9_Badge",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T9_Hairpin": {
        "id": "input-T9_Hairpin",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T9_Charm": {
        "id": "input-T9_Charm",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T9_Watch": {
        "id": "input-T9_Watch",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T9_Necklace": {
        "id": "input-T9_Necklace",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable"
    },
    "T10_Hat": {
        "id": "input-T10_Hat",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable",
        "Right": "input-T2_Gloves"
    },
    "T10_Gloves": {
        "id": "input-T10_Gloves",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable",
        "Right": "input-T2_Shoes"
    },
    "T10_Shoes": {
        "id": "input-T10_Shoes",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable",
        "Right": "input-T2_Bag"
    },
    "T10_Bag": {
        "id": "input-T10_Bag",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable",
        "Right": "input-T2_Badge"
    },
    "T10_Badge": {
        "id": "input-T10_Badge",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable",
        "Right": "input-T2_Hairpin"
    },
    "T10_Hairpin": {
        "id": "input-T10_Hairpin",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable",
        "Right": "input-T2_Charm"
    },
    "T10_Charm": {
        "id": "input-T10_Charm",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable",
        "Right": "input-T2_Watch"
    },
    "T10_Watch": {
        "id": "input-T10_Watch",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable",
        "Right": "input-T2_Necklace"
    },
    "T10_Necklace": {
        "id": "input-T10_Necklace",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "gearTable",
        "Right": "input-UBP_Hat"
    },
    "GXP_4": {
        "id": "input-GXP_4",
        "location": "gearModal",
        "min": "0",
        "max": "999999",
        "navigation": "direct",
        "Left": "input-GXP_3",
        "Up": "input-GXP_3"
    },
    "GXP_3": {
        "id": "input-GXP_3",
        "location": "gearModal",
        "min": "0",
        "max": "999999",
        "navigation": "direct",
        "Right": "input-GXP_4",
        "Left": "input-GXP_2",
        "Down": "input-GXP_4",
        "Up": "input-GXP_2"
    },
    "GXP_2": {
        "id": "input-GXP_2",
        "location": "gearModal",
        "min": "0",
        "max": "999999",
        "navigation": "direct",
        "Right": "input-GXP_3",
        "Left": "input-GXP_1",
        "Down": "input-GXP_3",
        "Up": "input-GXP_1"
    },
    "GXP_1": {
        "id": "input-GXP_1",
        "location": "gearModal",
        "min": "0",
        "max": "999999",
        "navigation": "direct",
        "Right": "input-GXP_2",
        "Down": "input-GXP_2"
    },
    "T4_Spring": {
        "id": "input-T4_Spring",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "direct",
        "Left": "input-T3_Spring",
        "Right": "input-T1_Hammer",
        "Down": "input-T4_Hammer",
        "Up": "input-T3_Needle"
    },
    "T3_Spring": {
        "id": "input-T3_Spring",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "direct",
        "Left": "input-T2_Spring",
        "Right": "input-T4_Spring",
        "Down": "input-T3_Hammer",
        "Up": "input-T2_Needle"
    },
    "T2_Spring": {
        "id": "input-T2_Spring",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "direct",
        "Left": "input-T1_Spring",
        "Right": "input-T3_Spring",
        "Down": "input-T2_Hammer",
        "Up": "input-T1_Needle"
    },
    "T1_Spring": {
        "id": "input-T1_Spring",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "direct",
        "Left": "input-T4_Needle",
        "Right": "input-T2_Spring",
        "Down": "input-T1_Hammer"
    },
    "T4_Hammer": {
        "id": "input-T4_Hammer",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "direct",
        "Left": "input-T3_Hammer",
        "Right": "input-T1_Barrel",
        "Down": "input-T4_Barrel",
        "Up": "input-T4_Spring"
    },
    "T3_Hammer": {
        "id": "input-T3_Hammer",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "direct",
        "Left": "input-T2_Hammer",
        "Right": "input-T4_Hammer",
        "Down": "input-T3_Barrel",
        "Up": "input-T3_Spring"
    },
    "T2_Hammer": {
        "id": "input-T2_Hammer",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "direct",
        "Left": "input-T1_Hammer",
        "Right": "input-T3_Hammer",
        "Down": "input-T2_Barrel",
        "Up": "input-T2_Spring"
    },
    "T1_Hammer": {
        "id": "input-T1_Hammer",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "direct",
        "Left": "input-T4_Spring",
        "Right": "input-T2_Hammer",
        "Down": "input-T1_Barrel",
        "Up": "input-T1_Spring"
    },
    "T4_Barrel": {
        "id": "input-T4_Barrel",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "direct",
        "Left": "input-T3_Barrel",
        "Right": "input-T1_Needle",
        "Down": "input-T4_Needle",
        "Up": "input-T4_Hammer"
    },
    "T3_Barrel": {
        "id": "input-T3_Barrel",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "direct",
        "Left": "input-T2_Barrel",
        "Right": "input-T4_Barrel",
        "Down": "input-T3_Needle",
        "Up": "input-T3_Hammer"
    },
    "T2_Barrel": {
        "id": "input-T2_Barrel",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "direct",
        "Left": "input-T1_Barrel",
        "Right": "input-T3_Barrel",
        "Down": "input-T2_Needle",
        "Up": "input-T2_Hammer"
    },
    "T1_Barrel": {
        "id": "input-T1_Barrel",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "direct",
        "Left": "input-T4_Hammer",
        "Right": "input-T2_Barrel",
        "Down": "input-T1_Needle",
        "Up": "input-T1_Hammer"
    },
    "T4_Needle": {
        "id": "input-T4_Needle",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "direct",
        "Left": "input-T3_Needle",
        "Right": "input-T1_Spring",
        "Up": "input-T4_Barrel"
    },
    "T3_Needle": {
        "id": "input-T3_Needle",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "direct",
        "Left": "input-T2_Needle",
        "Right": "input-T4_Needle",
        "Down": "input-T4_Spring",
        "Up": "input-T3_Barrel"
    },
    "T2_Needle": {
        "id": "input-T2_Needle",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "direct",
        "Left": "input-T1_Needle",
        "Right": "input-T3_Needle",
        "Down": "input-T3_Spring",
        "Up": "input-T2_Barrel"
    },
    "T1_Needle": {
        "id": "input-T1_Needle",
        "location": "gearModal",
        "min": "0",
        "max": "99999",
        "navigation": "direct",
        "Left": "input-T4_Barrel",
        "Right": "input-T2_Needle",
        "Down": "input-T2_Spring",
        "Up": "input-T1_Barrel"
    },
    "Eleph_Owned": {
        "id": "input_eleph_owned",
        "location": "characterModal",
        "min": "0",
        "max": "999"
    },
    "Eleph_Cost": {
        "id": "input_eleph_cost",
        "location": "characterModal",
        "min": "1",
        "max": "5"
    },
    "Eleph_Purchasable": {
        "id": "input_eleph_purchasable",
        "location": "characterModal",
        "min": "1",
        "max": "20"
    },
    "Node_Sweeps": {
        "id": "input_farm_nodes",
        "location": "characterModal",
        "min": "0",
        requisite: {
            "sweepMax": {
                type: "object",
                name: "Node Sweeps",
                compare: "max",
                mode: "direct",
                sanitise: true
            }
        }
    }
}