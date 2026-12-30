(function () {
  "use strict";
  window.IslandRegistry = window.IslandRegistry || {
    items: {},
    register(id, def) {
      this.items[id] = def;
    }
  };

  const GROUND = {"x":98,"z":98,"color":"#4d9b38"};
  const BLOCKS = [
  {"id":"part_1","shape":"cylinder","color":"#1e293b","pos":[24.88,4.2,-24.58],"scale":[3.5,3.5,3.5],"rot":[0,0,0]},
  {"id":"part_2","shape":"cylinder","color":"#1e293b","pos":[13.85,11.49,-18.54],"scale":[9.2,9.2,9.2],"rot":[0,0,0]},
  {"id":"part_3","shape":"box","color":"#e2c799","pos":[20.4,1.1,-3.82],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_4","shape":"box","color":"#e2c799","pos":[19.83,1.1,-1.62],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_5","shape":"box","color":"#e2c799","pos":[20.14,1.1,0.58],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_6","shape":"box","color":"#e2c799","pos":[20.04,1.1,2.78],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_7","shape":"box","color":"#e2c799","pos":[19.79,1.1,4.98],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_8","shape":"box","color":"#e2c799","pos":[20.37,1.1,7.18],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_9","shape":"box","color":"#e2c799","pos":[20.02,1.1,9.38],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_10","shape":"box","color":"#e2c799","pos":[20.15,3.3,-3.82],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_11","shape":"box","color":"#e2c799","pos":[19.67,3.3,-1.62],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_12","shape":"box","color":"#e2c799","pos":[20.43,3.3,0.58],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_13","shape":"box","color":"#e2c799","pos":[19.79,3.3,2.78],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_14","shape":"box","color":"#e2c799","pos":[20.05,3.3,4.98],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_15","shape":"box","color":"#e2c799","pos":[20.64,3.3,7.18],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_16","shape":"box","color":"#e2c799","pos":[19.9,3.3,9.38],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_17","shape":"box","color":"#e2c799","pos":[19.96,5.5,-3.82],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_18","shape":"box","color":"#e2c799","pos":[20.19,5.5,-1.62],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_19","shape":"box","color":"#e2c799","pos":[20.81,5.5,0.58],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_20","shape":"box","color":"#e2c799","pos":[20.1,5.5,2.04],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_21","shape":"box","color":"#e2c799","pos":[20.51,5.5,4.24],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_22","shape":"box","color":"#e2c799","pos":[20.93,5.5,7.18],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_23","shape":"box","color":"#e2c799","pos":[19.91,5.5,9.38],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_24","shape":"box","color":"#e2c799","pos":[19.89,7.7,-3.82],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_25","shape":"box","color":"#e2c799","pos":[19.87,7.7,-1.62],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_26","shape":"box","color":"#e2c799","pos":[20.29,7.7,0.58],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_27","shape":"box","color":"#e2c799","pos":[18.09,7.7,2.04],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_28","shape":"box","color":"#e2c799","pos":[20.29,7.7,2.78],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_29","shape":"box","color":"#e2c799","pos":[20.29,7.7,4.98],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_30","shape":"box","color":"#e2c799","pos":[20.29,7.7,7.18],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_31","shape":"box","color":"#e2c799","pos":[20.29,7.7,9.38],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_32","shape":"box","color":"#e2c799","pos":[10.34,1.1,-3.82],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_33","shape":"box","color":"#e2c799","pos":[10.97,1.1,-1.62],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_34","shape":"box","color":"#e2c799","pos":[11.2,1.1,2.04],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_35","shape":"box","color":"#e2c799","pos":[13.4,1.1,4.98],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_36","shape":"box","color":"#e2c799","pos":[11.2,1.1,7.18],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_37","shape":"box","color":"#e2c799","pos":[9,1.1,4.24],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_38","shape":"box","color":"#e2c799","pos":[10.41,3.3,-1.62],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_39","shape":"box","color":"#e2c799","pos":[11.2,5.5,-1.62],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_40","shape":"box","color":"#e2c799","pos":[9,1.1,-1.62],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_41","shape":"box","color":"#e2c799","pos":[11.2,3.3,2.78],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_42","shape":"box","color":"#e2c799","pos":[11.2,1.1,4.98],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_43","shape":"box","color":"#e2c799","pos":[11.2,3.3,7.18],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_44","shape":"box","color":"#e2c799","pos":[10.15,5.5,7.18],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_45","shape":"box","color":"#e2c799","pos":[9.76,5.5,-0.16],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_46","shape":"box","color":"#e2c799","pos":[11.2,7.7,0.58],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_47","shape":"box","color":"#e2c799","pos":[9,1.1,2.78],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_48","shape":"box","color":"#e2c799","pos":[11.2,0.34,9.38],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_49","shape":"box","color":"#e2c799","pos":[10.18,1.1,11.58],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_50","shape":"box","color":"#e2c799","pos":[9,3.3,12.31],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_51","shape":"box","color":"#e2c799","pos":[13.4,1.1,10.11],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_52","shape":"box","color":"#e2c799","pos":[13.4,2.54,9.38],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_53","shape":"box","color":"#e2c799","pos":[11.2,3.3,9.38],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_54","shape":"box","color":"#e2c799","pos":[9.9,1.1,7.18],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_55","shape":"box","color":"#e2c799","pos":[11.2,5.5,9.38],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_56","shape":"box","color":"#e2c799","pos":[9,14.99,-3.82],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_57","shape":"box","color":"#e2c799","pos":[9,15.49,-1.62],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_58","shape":"box","color":"#e2c799","pos":[9,15.87,0.58],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_59","shape":"box","color":"#e2c799","pos":[9.92,15.54,2.78],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_60","shape":"box","color":"#e2c799","pos":[9,17.74,4.24],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_61","shape":"box","color":"#e2c799","pos":[9,17.74,6.44],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_62","shape":"box","color":"#e2c799","pos":[9.5,17.74,-1.86],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_63","shape":"box","color":"#e2c799","pos":[9.72,17.74,10.84],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_64","shape":"box","color":"#e2c799","pos":[18.09,15.54,-3.82],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_65","shape":"box","color":"#e2c799","pos":[18.09,15.54,-1.62],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_66","shape":"box","color":"#e2c799","pos":[18.09,17.74,-0.16],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_67","shape":"box","color":"#e2c799","pos":[18.09,9.9,-2.36],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_68","shape":"box","color":"#e2c799","pos":[18.09,13.34,-1.62],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_69","shape":"box","color":"#e2c799","pos":[18.09,9.9,-0.16],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_70","shape":"box","color":"#e2c799","pos":[16.6,13.34,-2.36],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_71","shape":"box","color":"#e2c799","pos":[18.09,13.34,0.58],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_72","shape":"box","color":"#e2c799","pos":[18.09,13.34,2.78],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_73","shape":"box","color":"#e2c799","pos":[18.09,13.34,4.98],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_74","shape":"box","color":"#e2c799","pos":[18.09,13.34,7.18],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_75","shape":"box","color":"#e2c799","pos":[11.2,14.44,-2.36],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_76","shape":"box","color":"#e2c799","pos":[10.38,15.54,-5.22],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_77","shape":"box","color":"#e2c799","pos":[15.6,15.54,-2.36],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_78","shape":"box","color":"#e2c799","pos":[15.6,15.54,-0.16],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_79","shape":"box","color":"#e2c799","pos":[17.8,15.54,0.58],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_80","shape":"box","color":"#e2c799","pos":[14.4,14.79,-0.16],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_81","shape":"box","color":"#e2c799","pos":[13.4,15.54,2.04],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_82","shape":"box","color":"#e2c799","pos":[11.2,14.76,-0.16],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_83","shape":"box","color":"#e2c799","pos":[11.2,15.54,4.98],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_84","shape":"box","color":"#e2c799","pos":[13.4,15.54,4.24],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_85","shape":"box","color":"#e2c799","pos":[16.6,15.54,2.04],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_86","shape":"box","color":"#e2c799","pos":[17.8,15.54,2.78],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_87","shape":"box","color":"#e2c799","pos":[17.8,15.54,4.98],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_88","shape":"box","color":"#e2c799","pos":[13.4,15.54,6.44],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_89","shape":"box","color":"#e2c799","pos":[11.2,15.54,7.18],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_90","shape":"box","color":"#e2c799","pos":[6.8,6.53,-4.56],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_91","shape":"slab","color":"#c9b99a","pos":[38.5,8,-2.38],"scale":[4.8,4.8,4.8],"rot":[1.571,1.571,0]},
  {"id":"part_92","shape":"box","color":"#e2c799","pos":[-39.13,1.1,-35.61],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_93","shape":"box","color":"#e2c799","pos":[-39.43,3.3,-34.63],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_94","shape":"box","color":"#e2c799","pos":[-39.14,5.5,-35.14],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_95","shape":"box","color":"#e2c799","pos":[-38.51,7.7,-35.49],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_97","shape":"box","color":"#e2c799","pos":[9,3.3,10.11],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_98","shape":"box","color":"#e2c799","pos":[-37.94,9.9,-35.44],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_100","shape":"box","color":"#e2c799","pos":[-38.02,13.34,-35.1],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_101","shape":"box","color":"#e2c799","pos":[-37.98,15.54,-35.7],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_104","shape":"box","color":"#e2c799","pos":[-37.98,17.74,-36.01],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_109","shape":"box","color":"#e2c799","pos":[-38.4,19.94,-38.21],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_110","shape":"box","color":"#e2c799","pos":[-36.2,19.94,-38.21],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_111","shape":"box","color":"#e2c799","pos":[-36.2,19.94,-38.21],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_112","shape":"box","color":"#e2c799","pos":[-38.4,19.94,-36.01],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_113","shape":"box","color":"#e2c799","pos":[-38.4,22.14,-36.01],"scale":[4.6,0.6,0.6],"rot":[1.396,0,0]},
  {"id":"part_114","shape":"box","color":"#e2c799","pos":[-38.4,10.7,-36.01],"scale":[1,1.4,1],"rot":[0,0,0]},
  {"id":"part_115","shape":"box","color":"#e2c799","pos":[-38.4,13.34,-36.01],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_116","shape":"box","color":"#e2c799","pos":[-38.4,13.34,-36.01],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_117","shape":"box","color":"#e2c799","pos":[-38.4,21.37,-36],"scale":[1,1,7.6],"rot":[0,0,0]},
  {"id":"part_119","shape":"box","color":"#e2c799","pos":[-36.2,23.57,-38.21],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_120","shape":"box","color":"#e2c799","pos":[-36.2,22.14,-38.21],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_121","shape":"box","color":"#e2c799","pos":[-38.4,13.34,-38.21],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_122","shape":"box","color":"#e2c799","pos":[-36.2,23.57,-42.87],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_123","shape":"box","color":"#e2c799","pos":[-38.4,23.57,-43.52],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_124","shape":"box","color":"#e2c799","pos":[-40.6,21.37,-38.21],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_125","shape":"box","color":"#e2c799","pos":[-40.6,23.57,-38.21],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_126","shape":"box","color":"#e2c799","pos":[-42.8,22.14,-38.21],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_127","shape":"box","color":"#e2c799","pos":[-42.8,23.57,-41.32],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_128","shape":"box","color":"#e2c799","pos":[-45,23.57,-41.32],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_129","shape":"box","color":"#e2c799","pos":[-40.6,19.94,-41.32],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_130","shape":"box","color":"#e2c799","pos":[-40.6,21.37,-41.32],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_131","shape":"box","color":"#e2c799","pos":[-40.6,22.14,-43.52],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_132","shape":"box","color":"#e2c799","pos":[-15.14,1.1,-1.62],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_133","shape":"box","color":"#e2c799","pos":[-10.41,1.1,10.11],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_134","shape":"box","color":"#e2c799","pos":[-28.78,1.1,13.78],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_135","shape":"box","color":"#e2c799","pos":[-36.2,1.1,-4.56],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_136","shape":"box","color":"#e2c799","pos":[-36.2,1.1,-11.15],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_137","shape":"box","color":"#e2c799","pos":[-12.61,1.1,-18.58],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_138","shape":"box","color":"#e2c799","pos":[-3.42,1.1,-6.76],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_139","shape":"box","color":"#e2c799","pos":[-6.37,1.1,2.78],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_140","shape":"box","color":"#e2c799","pos":[-15.92,1.1,17.42],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_141","shape":"box","color":"#e2c799","pos":[-27.45,1.1,-6.76],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_142","shape":"box","color":"#e2c799","pos":[-27.83,1.1,-13.35],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_143","shape":"box","color":"#e2c799","pos":[-17.34,1.1,-33.81],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_144","shape":"box","color":"#e2c799","pos":[9,1.1,-38.21],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_145","shape":"box","color":"#e2c799","pos":[4.6,3.3,-26.54],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_146","shape":"box","color":"#e2c799","pos":[0.7,1.1,-16.38],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_147","shape":"box","color":"#e2c799","pos":[2.9,1.1,2.04],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_148","shape":"box","color":"#e2c799","pos":[9.7,1.1,15.98],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_149","shape":"box","color":"#e2c799","pos":[9,1.1,18.18],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_150","shape":"box","color":"#e2c799","pos":[-19.54,1.1,18.18],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_151","shape":"box","color":"#e2c799","pos":[-34,1.1,31.53],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_152","shape":"box","color":"#e2c799","pos":[-27.67,1.1,35.33],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_153","shape":"box","color":"#e2c799","pos":[5.1,1.1,36.18],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_154","shape":"box","color":"#e2c799","pos":[15.6,1.1,42.58],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_155","shape":"box","color":"#e2c799","pos":[-12.61,1.1,33.13],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_156","shape":"box","color":"#e2c799","pos":[0.7,1.1,30.93],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_157","shape":"box","color":"#e2c799","pos":[28.66,1.1,40.38],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_158","shape":"box","color":"#e2c799","pos":[7.3,1.1,22.68],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_159","shape":"box","color":"#e2c799","pos":[-6.46,1.1,13.78],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_160","shape":"box","color":"#e2c799","pos":[-10.41,1.1,15.98],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_161","shape":"box","color":"#e2c799","pos":[20,1.1,23.44],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_162","shape":"box","color":"#e2c799","pos":[26.46,1.1,31.88],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_163","shape":"box","color":"#e2c799","pos":[22.2,1.1,38.18],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_164","shape":"box","color":"#e2c799","pos":[13.4,1.1,39.19],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_165","shape":"box","color":"#e2c799","pos":[0.7,1.1,42.58],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_166","shape":"box","color":"#e2c799","pos":[-8.21,1.1,42.58],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_167","shape":"box","color":"#e2c799","pos":[-34,1.1,40.38],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_168","shape":"box","color":"#e2c799","pos":[-38.4,1.1,39.23],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_169","shape":"box","color":"#e2c799","pos":[-45,1.1,30.93],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_170","shape":"box","color":"#e2c799","pos":[-45,1.1,18.18],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_171","shape":"box","color":"#e2c799","pos":[-40.6,1.1,7.91],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_172","shape":"box","color":"#e2c799","pos":[-34,1.1,9.38],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_173","shape":"box","color":"#e2c799","pos":[-29.87,1.1,7.91],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_174","shape":"box","color":"#e2c799","pos":[-19.54,1.1,13.78],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_175","shape":"box","color":"#e2c799","pos":[-19.54,1.1,33.13],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_176","shape":"box","color":"#e2c799","pos":[-17.34,1.1,38.18],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_177","shape":"box","color":"#e2c799","pos":[-23.82,1.1,41.43],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_178","shape":"box","color":"#e2c799","pos":[-32.07,1.1,31.89],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_179","shape":"box","color":"#e2c799","pos":[-32.07,1.1,24.88],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_180","shape":"box","color":"#e2c799","pos":[-18.12,1.1,27.08],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_181","shape":"box","color":"#e2c799","pos":[-8.21,1.1,23.43],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_182","shape":"box","color":"#e2c799","pos":[-0.13,1.1,22.68],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_183","shape":"box","color":"#e2c799","pos":[13.4,1.1,27.08],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_184","shape":"box","color":"#e2c799","pos":[28.66,1.1,30.93],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_185","shape":"box","color":"#e2c799","pos":[36.16,1.1,33.13],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_186","shape":"box","color":"#e2c799","pos":[40.4,1.1,39.23],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_187","shape":"box","color":"#e2c799","pos":[42.6,1.1,43.63],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_188","shape":"box","color":"#e2c799","pos":[42.6,1.1,35.33],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_189","shape":"box","color":"#e2c799","pos":[33.02,1.1,21.23],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_190","shape":"box","color":"#e2c799","pos":[22.2,1.1,17.43],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_191","shape":"box","color":"#e2c799","pos":[13.4,1.1,14.51],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_192","shape":"box","color":"#e2c799","pos":[-15.14,1.1,2.78],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_193","shape":"box","color":"#e2c799","pos":[-21.62,1.1,-20.78],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_194","shape":"box","color":"#e2c799","pos":[-30.98,1.1,-26.54],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_195","shape":"box","color":"#e2c799","pos":[-36.2,1.1,-22.98],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_196","shape":"box","color":"#e2c799","pos":[-40.6,1.1,-15.55],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_197","shape":"box","color":"#e2c799","pos":[-36.2,1.1,-7.78],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_198","shape":"box","color":"#e2c799","pos":[-42.8,1.1,4.98],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_199","shape":"box","color":"#e2c799","pos":[-19.42,1.1,-11.15],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_200","shape":"box","color":"#e2c799","pos":[-10.41,1.1,-15.55],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_201","shape":"box","color":"#e2c799","pos":[-23.82,1.1,19.63],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_202","shape":"cylinder","color":"#e2c799","pos":[-38.7,1,24.58],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_203","shape":"cylinder","color":"#e2c799","pos":[-25.17,1,13.48],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_204","shape":"cylinder","color":"#e2c799","pos":[-8.96,1,2.48],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_205","shape":"cylinder","color":"#e2c799","pos":[-6.16,1,23.73],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_206","shape":"cylinder","color":"#e2c799","pos":[-10.71,1,35.63],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_207","shape":"cylinder","color":"#e2c799","pos":[-8.96,1,-0.32],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_208","shape":"cylinder","color":"#e2c799","pos":[-7.91,1,4.54],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_209","shape":"cylinder","color":"#e2c799","pos":[-17.64,1,14.93],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_210","shape":"cylinder","color":"#e2c799","pos":[-20.44,1,16.28],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_211","shape":"cylinder","color":"#e2c799","pos":[-17.64,1,10.68],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_212","shape":"cylinder","color":"#e2c799","pos":[-10.71,3.4,10.68],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_213","shape":"cylinder","color":"#e2c799","pos":[-8.96,1,10.68],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_214","shape":"cylinder","color":"#e2c799","pos":[-13.51,1,12.13],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_215","shape":"cylinder","color":"#e2c799","pos":[-19.12,3.4,13.48],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_216","shape":"cylinder","color":"#e2c799","pos":[-17.64,3.4,13.48],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_217","shape":"cone","color":"#e2c799","pos":[-35.7,1.5,7.68],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_218","shape":"cone","color":"#e2c799","pos":[-30.37,3.7,9.13],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_219","shape":"cone","color":"#e2c799","pos":[-24.32,1.5,7.68],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_220","shape":"cone","color":"#e2c799","pos":[-18.92,1.5,10.88],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_221","shape":"cone","color":"#e2c799","pos":[-18.92,6.7,15.13],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_222","shape":"cone","color":"#e2c799","pos":[-18.92,6.7,18.33],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_223","shape":"cone","color":"#e2c799","pos":[-18.92,1.5,16.48],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_224","shape":"cone","color":"#e2c799","pos":[-17.44,1.5,25.38],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_225","shape":"cone","color":"#e2c799","pos":[-10.51,1.5,39.88],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_226","shape":"cone","color":"#e2c799","pos":[-2,1.5,33.63],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_227","shape":"slab","color":"#c9b99a","pos":[-18.72,-0.22,-2.92],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_228","shape":"slab","color":"#c9b99a","pos":[-9.36,0.22,-2.92],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_229","shape":"sphere","color":"#e2c799","pos":[-31.55,1.8,4.73],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_230","shape":"sphere","color":"#e2c799","pos":[-24.07,1.8,-4.31],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_231","shape":"sphere","color":"#e2c799","pos":[-14.49,1.8,-13.1],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_232","shape":"sphere","color":"#e2c799","pos":[-1.75,1.8,-17.26],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_233","shape":"sphere","color":"#e2c799","pos":[4.85,1.8,-6.27],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_234","shape":"sphere","color":"#e2c799","pos":[-10.76,4.5,36.58],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_235","shape":"sphere","color":"#e2c799","pos":[-13.46,1.8,35.58],"scale":[1,1,1],"rot":[0,0,0]},
  {"id":"part_236","shape":"sphere","color":"#e2c799","pos":[-29.62,1.8,21.28],"scale":[1,1,1],"rot":[0,0,0]}
  ];

  const NPCS = [
    {
      id: "npc_253",
      name: "quest_npc_254",
      skinColors: { hair: "#3b2314", skin: "#f1c27d", shirt: "#7e22ce", pants: "#1e293b" },
      pos: [45.07, -0.01, 44.22],
      rotY: 0,
      ringRadius: 4.2,
      quest: {
        id: "starter_raiders_quest",
        title: "Dock Raiders Cleanup",
        targetCount: 3,
        rewardXp: 250,
        rewardBeli: 500
      }
    }
  ];

  const ENEMIES_CFG = [
    { id:"enemy_237", name:"dock_raider_238", level:1, maxHp:120, skinColors:{hair:"#1f2937",skin:"#f1c27d",shirt:"#dc2626",pants:"#450a0a"}, x:-29.97, y:-0.01, z:47.15 },
    { id:"enemy_238", name:"dock_raider_239", level:1, maxHp:120, skinColors:{hair:"#1f2937",skin:"#f1c27d",shirt:"#dc2626",pants:"#450a0a"}, x:15, y:22.08, z:-18.87 },
    { id:"enemy_240", name:"dock_raider_241", level:1, maxHp:120, skinColors:{hair:"#1f2937",skin:"#f1c27d",shirt:"#dc2626",pants:"#450a0a"}, x:16.45, y:22.53, z:-25.78 },
    { id:"enemy_241", name:"dock_raider_242", level:1, maxHp:120, skinColors:{hair:"#1f2937",skin:"#f1c27d",shirt:"#dc2626",pants:"#450a0a"}, x:21.74, y:22.53, z:-19.16 },
    { id:"enemy_242", name:"dock_raider_243", level:1, maxHp:120, skinColors:{hair:"#1f2937",skin:"#f1c27d",shirt:"#dc2626",pants:"#450a0a"}, x:6.36, y:22.53, z:-19.42 },
    { id:"enemy_243", name:"dock_raider_244", level:1, maxHp:120, skinColors:{hair:"#1f2937",skin:"#f1c27d",shirt:"#dc2626",pants:"#450a0a"}, x:13.39, y:22.53, z:-12.65 },
    { id:"enemy_244", name:"dock_raider_245", level:1, maxHp:120, skinColors:{hair:"#1f2937",skin:"#f1c27d",shirt:"#dc2626",pants:"#450a0a"}, x:26.22, y:8.4, z:-24.81 },
    { id:"enemy_245", name:"dock_raider_246", level:1, maxHp:120, skinColors:{hair:"#1f2937",skin:"#f1c27d",shirt:"#dc2626",pants:"#450a0a"}, x:35.1, y:-0.01, z:4.17 },
    { id:"enemy_246", name:"dock_raider_247", level:1, maxHp:120, skinColors:{hair:"#1f2937",skin:"#f1c27d",shirt:"#dc2626",pants:"#450a0a"}, x:22.9, y:-0.01, z:5.43 },
    { id:"enemy_247", name:"dock_raider_248", level:1, maxHp:120, skinColors:{hair:"#1f2937",skin:"#f1c27d",shirt:"#dc2626",pants:"#450a0a"}, x:-13.49, y:-0.01, z:-26.24 },
    { id:"enemy_248", name:"dock_raider_249", level:1, maxHp:120, skinColors:{hair:"#1f2937",skin:"#f1c27d",shirt:"#dc2626",pants:"#450a0a"}, x:14.33, y:-0.01, z:3.04 },
    { id:"enemy_249", name:"dock_raider_250", level:1, maxHp:120, skinColors:{hair:"#1f2937",skin:"#f1c27d",shirt:"#dc2626",pants:"#450a0a"}, x:-24.84, y:-0.01, z:-1.75 },
    { id:"enemy_250", name:"dock_raider_251", level:1, maxHp:120, skinColors:{hair:"#1f2937",skin:"#f1c27d",shirt:"#dc2626",pants:"#450a0a"}, x:-29.87, y:-0.01, z:-40.2 },
    { id:"enemy_251", name:"dock_raider_252", level:1, maxHp:120, skinColors:{hair:"#1f2937",skin:"#f1c27d",shirt:"#dc2626",pants:"#450a0a"}, x:-7.18, y:-0.01, z:-10.32 },
    { id:"enemy_252", name:"dock_raider_253", level:1, maxHp:120, skinColors:{hair:"#1f2937",skin:"#f1c27d",shirt:"#dc2626",pants:"#450a0a"}, x:-27.87, y:2.2, z:-13.64 }
  ];

  function makeGeo(THREE, shape) {
    if (shape === "cylinder") return new THREE.CylinderGeometry(1.4, 1.4, 2.4, 16);
    if (shape === "cone") return new THREE.ConeGeometry(1.6, 3.0, 12);
    if (shape === "slab") return new THREE.BoxGeometry(3.6, 0.45, 2.4);
    if (shape === "sphere") return new THREE.SphereGeometry(1.35, 16, 12);
    return new THREE.BoxGeometry(2.2, 2.2, 2.2);
  }

  function makeChar(THREE, c, id, role) {
    const g = new THREE.Group();
    const s = new THREE.MeshStandardMaterial({ color: c.skin, roughness: 0.8 });
    const sh = new THREE.MeshStandardMaterial({ color: c.shirt, roughness: 0.7 });
    const p = new THREE.MeshStandardMaterial({ color: c.pants, roughness: 0.8 });
    const h = new THREE.MeshStandardMaterial({ color: c.hair, roughness: 0.9 });
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.75, 0.75), s); head.position.y = 2.15;
    const hair = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.25, 0.8), h); hair.position.y = 2.55;
    const torso = new THREE.Mesh(new THREE.BoxGeometry(0.8, 1.05, 0.45), sh); torso.position.y = 1.25;
    const la = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.0, 0.38), s); la.position.set(-0.6, 1.28, 0);
    const ra = new THREE.Mesh(new THREE.BoxGeometry(0.35, 1.0, 0.38), sh); ra.position.set(0.6, 1.28, 0);
    const ll = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.75, 0.4), p); ll.position.set(-0.2, 0.38, 0);
    const rl = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.75, 0.4), p); rl.position.set(0.2, 0.38, 0);
    g.add(head, hair, torso, la, ra, ll, rl);
    g.userData = { id, role, parts: { head, torso, leftArm: la, rightArm: ra, leftLeg: ll, rightLeg: rl } };
    return g;
  }

  function createIslandDef(id, name) {
    return {
      id,
      name,
      levelRange: [1, 50],
      build(context) {
        const THREE = context.THREE;
        const root = new THREE.Group();

        const ground = new THREE.Mesh(
          new THREE.BoxGeometry(1, 1.2, 1),
          new THREE.MeshStandardMaterial({ color: GROUND.color, roughness: 0.88 })
        );
        ground.position.y = -0.6;
        ground.scale.set(GROUND.x, 1, GROUND.z);
        root.add(ground);

        for (const b of BLOCKS) {
          const mesh = new THREE.Mesh(
            makeGeo(THREE, b.shape),
            new THREE.MeshStandardMaterial({ color: b.color, roughness: 0.78 })
          );
          mesh.position.set(b.pos[0], b.pos[1], b.pos[2]);
          mesh.scale.set(b.scale[0], b.scale[1], b.scale[2]);
          mesh.rotation.set(b.rot[0], b.rot[1], b.rot[2]);
          root.add(mesh);
        }

        const npcEntries = NPCS.map((n) => {
          const mesh = makeChar(THREE, n.skinColors, n.id, "npc");
          mesh.position.set(n.pos[0], n.pos[1], n.pos[2]);
          mesh.rotation.y = n.rotY || 0;
          root.add(mesh);

          // Glowing white ring around NPC for quest talk trigger
          const radius = n.ringRadius || 4.2;
          const ringGeo = new THREE.RingGeometry(radius - 0.35, radius, 40);
          const ringMat = new THREE.MeshBasicMaterial({
            color: 0xffffff,
            side: THREE.DoubleSide,
            transparent: true,
            opacity: 0.85
          });
          const ringMesh = new THREE.Mesh(ringGeo, ringMat);
          ringMesh.rotation.x = -Math.PI / 2;
          ringMesh.position.set(n.pos[0], Math.max(0.08, n.pos[1] + 0.08), n.pos[2]);
          root.add(ringMesh);

          return {
            ...n,
            mesh,
            ringMesh,
            ringMat,
            radius,
            questState: "locked" // "locked" | "active" | "completed"
          };
        });

        const enemies = ENEMIES_CFG.map((cfg) => {
          const mesh = makeChar(THREE, cfg.skinColors, cfg.id, "enemy");
          mesh.position.set(cfg.x, cfg.y, cfg.z);
          root.add(mesh);
          return {
            ...cfg,
            hp: cfg.maxHp,
            alive: true,
            respawnTimer: 0,
            origin: { x: cfg.x, y: cfg.y, z: cfg.z },
            mesh
          };
        });

        const quest = {
          id: NPCS[0].quest.id,
          title: NPCS[0].quest.title,
          npcId: NPCS[0].id,
          accepted: false,
          completed: false,
          kills: 0,
          targetCount: NPCS[0].quest.targetCount,
          rewardXp: NPCS[0].quest.rewardXp,
          rewardBeli: NPCS[0].quest.rewardBeli
        };

        function getNearbyNpc(playerPos) {
          if (!playerPos) return null;
          for (const npc of npcEntries) {
            const dx = playerPos.x - npc.pos[0];
            const dz = playerPos.z - npc.pos[2];
            if (Math.hypot(dx, dz) <= npc.radius) return npc;
          }
          return null;
        }

        function talkToNpc(playerPos, onReward) {
          const npc = getNearbyNpc(playerPos);
          if (!npc) {
            return { ok: false, reason: "out_of_ring", message: "NPC ဘေးက အဖြူရောင်အဝိုင်းထဲကို အရင်ကပ်ပါ။" };
          }
          if (!quest.accepted && !quest.completed) {
            quest.accepted = true;
            npc.questState = "active";
            return {
              ok: true,
              action: "quest_accepted",
              quest,
              message: `${npc.name}: Dock Raiders ${quest.targetCount} ယောက်ကို ရှင်းပေးပါ!`
            };
          }
          if (quest.accepted && quest.kills >= quest.targetCount && !quest.completed) {
            quest.completed = true;
            npc.questState = "completed";
            if (typeof onReward === "function") {
              onReward({ xp: quest.rewardXp, beli: quest.rewardBeli, questId: quest.id });
            }
            return {
              ok: true,
              action: "quest_completed",
              quest,
              message: `Quest ပြီးသွားပြီ! +${quest.rewardXp} XP, +${quest.rewardBeli} Beli`
            };
          }
          return {
            ok: true,
            action: "quest_progress",
            quest,
            message: `လက်ရှိ ရှင်းပြီး: ${quest.kills}/${quest.targetCount}`
          };
        }

        function onEnemyKilled() {
          if (!quest.accepted || quest.completed) return;
          quest.kills = Math.min(quest.targetCount, quest.kills + 1);
        }

        let pulseClock = 0;
        function update(dt, playerPos) {
          pulseClock += dt || 0.016;
          for (const npc of npcEntries) {
            const near = Boolean(playerPos && Math.hypot(playerPos.x - npc.pos[0], playerPos.z - npc.pos[2]) <= npc.radius);
            const wave = 0.55 + 0.35 * Math.sin(pulseClock * 4.2);
            npc.ringMat.opacity = near ? 1.0 : wave;
            const s = near ? 1.06 + 0.04 * Math.sin(pulseClock * 8) : 1.0;
            npc.ringMesh.scale.set(s, s, 1);
          }
        }

        context.scene.add(root);
        return {
          root,
          layout: { playerSpawn: { x: 0, y: 1.4, z: 10 }, enemies: ENEMIES_CFG, npcs: NPCS },
          enemies,
          npcs: npcEntries,
          quest,
          getNearbyNpc,
          talkToNpc,
          onEnemyKilled,
          update,
          createPlayerModel() {
            return makeChar(THREE, { hair: "#3b2314", skin: "#f1c27d", shirt: "#f97316", pants: "#0f172a" }, "player", "player");
          },
          dispose() {
            context.scene.remove(root);
          }
        };
      }
    };
  }

  // Register as first island (starter-island) and custom-island alias
  window.IslandRegistry.register("starter-island", createIslandDef("starter-island", "Starter Island"));
  window.IslandRegistry.register("custom-island", createIslandDef("custom-island", "Custom Island"));
})();
