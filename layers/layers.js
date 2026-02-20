var wms_layers = [];


        var lyr_ESRIGraylight_0 = new ol.layer.Tile({
            'title': 'ESRI Gray (light)',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_RisquedePrcariteAlimentaire_1 = new ol.format.GeoJSON();
var features_RisquedePrcariteAlimentaire_1 = format_RisquedePrcariteAlimentaire_1.readFeatures(json_RisquedePrcariteAlimentaire_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RisquedePrcariteAlimentaire_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RisquedePrcariteAlimentaire_1.addFeatures(features_RisquedePrcariteAlimentaire_1);
var lyr_RisquedePrcariteAlimentaire_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RisquedePrcariteAlimentaire_1, 
                style: style_RisquedePrcariteAlimentaire_1,
                popuplayertitle: 'Risque de Précarite Alimentaire',
                interactive: true,
    title: 'Risque de Précarite Alimentaire<br />\
    <img src="styles/legend/RisquedePrcariteAlimentaire_1_0.png" /> Le plus bas<br />\
    <img src="styles/legend/RisquedePrcariteAlimentaire_1_1.png" /> Bas<br />\
    <img src="styles/legend/RisquedePrcariteAlimentaire_1_2.png" /> Moyen<br />\
    <img src="styles/legend/RisquedePrcariteAlimentaire_1_3.png" /> Élevé<br />\
    <img src="styles/legend/RisquedePrcariteAlimentaire_1_4.png" /> Le plus élevé<br />' });
var format_VillesCher_2 = new ol.format.GeoJSON();
var features_VillesCher_2 = format_VillesCher_2.readFeatures(json_VillesCher_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_VillesCher_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_VillesCher_2.addFeatures(features_VillesCher_2);
var lyr_VillesCher_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_VillesCher_2, 
                style: style_VillesCher_2,
                popuplayertitle: 'Villes Cher',
                interactive: false,
                title: '<img src="styles/legend/VillesCher_2.png" /> Villes Cher'
            });
var format_VillesLoiret_3 = new ol.format.GeoJSON();
var features_VillesLoiret_3 = format_VillesLoiret_3.readFeatures(json_VillesLoiret_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_VillesLoiret_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_VillesLoiret_3.addFeatures(features_VillesLoiret_3);
var lyr_VillesLoiret_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_VillesLoiret_3, 
                style: style_VillesLoiret_3,
                popuplayertitle: 'Villes Loiret',
                interactive: false,
                title: '<img src="styles/legend/VillesLoiret_3.png" /> Villes Loiret'
            });
var format_StrucutresCVL_4 = new ol.format.GeoJSON();
var features_StrucutresCVL_4 = format_StrucutresCVL_4.readFeatures(json_StrucutresCVL_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_StrucutresCVL_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_StrucutresCVL_4.addFeatures(features_StrucutresCVL_4);
var lyr_StrucutresCVL_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_StrucutresCVL_4, 
                style: style_StrucutresCVL_4,
                popuplayertitle: 'Strucutres CVL',
                interactive: false,
                title: '<img src="styles/legend/StrucutresCVL_4.png" /> Strucutres CVL'
            });
var format_Restaurantsocial_5 = new ol.format.GeoJSON();
var features_Restaurantsocial_5 = format_Restaurantsocial_5.readFeatures(json_Restaurantsocial_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Restaurantsocial_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Restaurantsocial_5.addFeatures(features_Restaurantsocial_5);
var lyr_Restaurantsocial_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Restaurantsocial_5, 
                style: style_Restaurantsocial_5,
                popuplayertitle: 'Restaurant social',
                interactive: true,
                title: '<img src="styles/legend/Restaurantsocial_5.png" /> Restaurant social'
            });
var format_Restaurantsocialetsolidaire_6 = new ol.format.GeoJSON();
var features_Restaurantsocialetsolidaire_6 = format_Restaurantsocialetsolidaire_6.readFeatures(json_Restaurantsocialetsolidaire_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Restaurantsocialetsolidaire_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Restaurantsocialetsolidaire_6.addFeatures(features_Restaurantsocialetsolidaire_6);
var lyr_Restaurantsocialetsolidaire_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Restaurantsocialetsolidaire_6, 
                style: style_Restaurantsocialetsolidaire_6,
                popuplayertitle: 'Restaurant social et solidaire',
                interactive: true,
                title: '<img src="styles/legend/Restaurantsocialetsolidaire_6.png" /> Restaurant social et solidaire'
            });
var format_Jardinsolidaire_7 = new ol.format.GeoJSON();
var features_Jardinsolidaire_7 = format_Jardinsolidaire_7.readFeatures(json_Jardinsolidaire_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Jardinsolidaire_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Jardinsolidaire_7.addFeatures(features_Jardinsolidaire_7);
var lyr_Jardinsolidaire_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Jardinsolidaire_7, 
                style: style_Jardinsolidaire_7,
                popuplayertitle: 'Jardin solidaire',
                interactive: true,
                title: '<img src="styles/legend/Jardinsolidaire_7.png" /> Jardin solidaire'
            });
var format_Espacefamille_8 = new ol.format.GeoJSON();
var features_Espacefamille_8 = format_Espacefamille_8.readFeatures(json_Espacefamille_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Espacefamille_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Espacefamille_8.addFeatures(features_Espacefamille_8);
var lyr_Espacefamille_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Espacefamille_8, 
                style: style_Espacefamille_8,
                popuplayertitle: 'Espace famille',
                interactive: true,
                title: '<img src="styles/legend/Espacefamille_8.png" /> Espace famille'
            });
var format_piceriesocialeetsolidaire_9 = new ol.format.GeoJSON();
var features_piceriesocialeetsolidaire_9 = format_piceriesocialeetsolidaire_9.readFeatures(json_piceriesocialeetsolidaire_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_piceriesocialeetsolidaire_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_piceriesocialeetsolidaire_9.addFeatures(features_piceriesocialeetsolidaire_9);
var lyr_piceriesocialeetsolidaire_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_piceriesocialeetsolidaire_9, 
                style: style_piceriesocialeetsolidaire_9,
                popuplayertitle: 'Épicerie sociale et solidaire',
                interactive: true,
                title: '<img src="styles/legend/piceriesocialeetsolidaire_9.png" /> Épicerie sociale et solidaire'
            });
var format_piceriesolidaire_10 = new ol.format.GeoJSON();
var features_piceriesolidaire_10 = format_piceriesolidaire_10.readFeatures(json_piceriesolidaire_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_piceriesolidaire_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_piceriesolidaire_10.addFeatures(features_piceriesolidaire_10);
var lyr_piceriesolidaire_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_piceriesolidaire_10, 
                style: style_piceriesolidaire_10,
                popuplayertitle: 'Épicerie solidaire',
                interactive: true,
                title: '<img src="styles/legend/piceriesolidaire_10.png" /> Épicerie solidaire'
            });
var format_piceriesociale_11 = new ol.format.GeoJSON();
var features_piceriesociale_11 = format_piceriesociale_11.readFeatures(json_piceriesociale_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_piceriesociale_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_piceriesociale_11.addFeatures(features_piceriesociale_11);
var lyr_piceriesociale_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_piceriesociale_11, 
                style: style_piceriesociale_11,
                popuplayertitle: 'Épicerie sociale',
                interactive: true,
                title: '<img src="styles/legend/piceriesociale_11.png" /> Épicerie sociale'
            });
var format_Petitdjeuner_12 = new ol.format.GeoJSON();
var features_Petitdjeuner_12 = format_Petitdjeuner_12.readFeatures(json_Petitdjeuner_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Petitdjeuner_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Petitdjeuner_12.addFeatures(features_Petitdjeuner_12);
var lyr_Petitdjeuner_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Petitdjeuner_12, 
                style: style_Petitdjeuner_12,
                popuplayertitle: 'Petit déjeuner',
                interactive: true,
                title: '<img src="styles/legend/Petitdjeuner_12.png" /> Petit déjeuner'
            });
var format_Distributionrepas_13 = new ol.format.GeoJSON();
var features_Distributionrepas_13 = format_Distributionrepas_13.readFeatures(json_Distributionrepas_13, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Distributionrepas_13 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Distributionrepas_13.addFeatures(features_Distributionrepas_13);
var lyr_Distributionrepas_13 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Distributionrepas_13, 
                style: style_Distributionrepas_13,
                popuplayertitle: 'Distribution repas',
                interactive: true,
                title: '<img src="styles/legend/Distributionrepas_13.png" /> Distribution repas'
            });
var format_Cuisinepartage_14 = new ol.format.GeoJSON();
var features_Cuisinepartage_14 = format_Cuisinepartage_14.readFeatures(json_Cuisinepartage_14, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Cuisinepartage_14 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Cuisinepartage_14.addFeatures(features_Cuisinepartage_14);
var lyr_Cuisinepartage_14 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Cuisinepartage_14, 
                style: style_Cuisinepartage_14,
                popuplayertitle: 'Cuisine partagée',
                interactive: true,
                title: '<img src="styles/legend/Cuisinepartage_14.png" /> Cuisine partagée'
            });
var format_Colisbb_15 = new ol.format.GeoJSON();
var features_Colisbb_15 = format_Colisbb_15.readFeatures(json_Colisbb_15, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Colisbb_15 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Colisbb_15.addFeatures(features_Colisbb_15);
var lyr_Colisbb_15 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Colisbb_15, 
                style: style_Colisbb_15,
                popuplayertitle: 'Colis bébé',
                interactive: true,
                title: '<img src="styles/legend/Colisbb_15.png" /> Colis bébé'
            });
var format_Centreitinrant_16 = new ol.format.GeoJSON();
var features_Centreitinrant_16 = format_Centreitinrant_16.readFeatures(json_Centreitinrant_16, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Centreitinrant_16 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Centreitinrant_16.addFeatures(features_Centreitinrant_16);
var lyr_Centreitinrant_16 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Centreitinrant_16, 
                style: style_Centreitinrant_16,
                popuplayertitle: 'Centre itinérant',
                interactive: true,
                title: '<img src="styles/legend/Centreitinrant_16.png" /> Centre itinérant'
            });
var format_Ateliercuisine_17 = new ol.format.GeoJSON();
var features_Ateliercuisine_17 = format_Ateliercuisine_17.readFeatures(json_Ateliercuisine_17, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Ateliercuisine_17 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Ateliercuisine_17.addFeatures(features_Ateliercuisine_17);
var lyr_Ateliercuisine_17 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Ateliercuisine_17, 
                style: style_Ateliercuisine_17,
                popuplayertitle: 'Atelier cuisine',
                interactive: true,
                title: '<img src="styles/legend/Ateliercuisine_17.png" /> Atelier cuisine'
            });
var format_Accueildejour_18 = new ol.format.GeoJSON();
var features_Accueildejour_18 = format_Accueildejour_18.readFeatures(json_Accueildejour_18, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Accueildejour_18 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Accueildejour_18.addFeatures(features_Accueildejour_18);
var lyr_Accueildejour_18 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Accueildejour_18, 
                style: style_Accueildejour_18,
                popuplayertitle: 'Accueil de jour',
                interactive: true,
                title: '<img src="styles/legend/Accueildejour_18.png" /> Accueil de jour'
            });
var format_Panieralimentaire_19 = new ol.format.GeoJSON();
var features_Panieralimentaire_19 = format_Panieralimentaire_19.readFeatures(json_Panieralimentaire_19, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Panieralimentaire_19 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Panieralimentaire_19.addFeatures(features_Panieralimentaire_19);
var lyr_Panieralimentaire_19 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Panieralimentaire_19, 
                style: style_Panieralimentaire_19,
                popuplayertitle: 'Panier alimentaire',
                interactive: true,
                title: '<img src="styles/legend/Panieralimentaire_19.png" /> Panier alimentaire'
            });
var format_Camionitinrant_20 = new ol.format.GeoJSON();
var features_Camionitinrant_20 = format_Camionitinrant_20.readFeatures(json_Camionitinrant_20, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Camionitinrant_20 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Camionitinrant_20.addFeatures(features_Camionitinrant_20);
var lyr_Camionitinrant_20 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Camionitinrant_20, 
                style: style_Camionitinrant_20,
                popuplayertitle: 'Camion itinérant',
                interactive: true,
                title: '<img src="styles/legend/Camionitinrant_20.png" /> Camion itinérant'
            });
var format_CherContour_21 = new ol.format.GeoJSON();
var features_CherContour_21 = format_CherContour_21.readFeatures(json_CherContour_21, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CherContour_21 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CherContour_21.addFeatures(features_CherContour_21);
var lyr_CherContour_21 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CherContour_21, 
                style: style_CherContour_21,
                popuplayertitle: 'Cher Contour',
                interactive: false,
                title: '<img src="styles/legend/CherContour_21.png" /> Cher Contour'
            });

lyr_ESRIGraylight_0.setVisible(true);lyr_RisquedePrcariteAlimentaire_1.setVisible(true);lyr_VillesCher_2.setVisible(true);lyr_VillesLoiret_3.setVisible(true);lyr_StrucutresCVL_4.setVisible(true);lyr_Restaurantsocial_5.setVisible(true);lyr_Restaurantsocialetsolidaire_6.setVisible(true);lyr_Jardinsolidaire_7.setVisible(true);lyr_Espacefamille_8.setVisible(true);lyr_piceriesocialeetsolidaire_9.setVisible(true);lyr_piceriesolidaire_10.setVisible(true);lyr_piceriesociale_11.setVisible(true);lyr_Petitdjeuner_12.setVisible(true);lyr_Distributionrepas_13.setVisible(true);lyr_Cuisinepartage_14.setVisible(true);lyr_Colisbb_15.setVisible(true);lyr_Centreitinrant_16.setVisible(true);lyr_Ateliercuisine_17.setVisible(true);lyr_Accueildejour_18.setVisible(true);lyr_Panieralimentaire_19.setVisible(true);lyr_Camionitinrant_20.setVisible(true);lyr_CherContour_21.setVisible(true);
var layersList = [lyr_ESRIGraylight_0,lyr_RisquedePrcariteAlimentaire_1,lyr_VillesCher_2,lyr_VillesLoiret_3,lyr_StrucutresCVL_4,lyr_Restaurantsocial_5,lyr_Restaurantsocialetsolidaire_6,lyr_Jardinsolidaire_7,lyr_Espacefamille_8,lyr_piceriesocialeetsolidaire_9,lyr_piceriesolidaire_10,lyr_piceriesociale_11,lyr_Petitdjeuner_12,lyr_Distributionrepas_13,lyr_Cuisinepartage_14,lyr_Colisbb_15,lyr_Centreitinrant_16,lyr_Ateliercuisine_17,lyr_Accueildejour_18,lyr_Panieralimentaire_19,lyr_Camionitinrant_20,lyr_CherContour_21];
lyr_RisquedePrcariteAlimentaire_1.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'CODE_SIREN': 'CODE_SIREN', 'NOM': 'NOM', 'NATURE': 'NATURE', 'Population': 'Population', 'score_fina': 'score_fina', 'Territoire': 'Territoire', 'layer': 'layer', 'path': 'path', 'Estimation du public en risque': 'Estimation du public en risque', 'Public accueili': 'Public accueili', 'Dispositifs': 'Dispositifs', });
lyr_VillesCher_2.set('fieldAliases', {'Ville': 'Ville', 'X': 'X', 'Y': 'Y', });
lyr_VillesLoiret_3.set('fieldAliases', {'Ville': 'Ville', 'X': 'X', 'Y': 'Y', });
lyr_StrucutresCVL_4.set('fieldAliases', {'fid': 'fid', 'rowId': 'rowId', 'Nom de la structure': 'Nom de la structure', 'Adresse postale': 'Adresse postale', 'Ville': 'Ville', 'Code Postal': 'Code Postal', 'L\'adresse email': 'L\'adresse email', 'Numéros de téléphone': 'Numéros de téléphone', 'Les services': 'Les services', 'Le lien de la fiche soliguide': 'Le lien de la fiche soliguide', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_Restaurantsocial_5.set('fieldAliases', {'fid': 'fid', 'rowId': 'rowId', 'Nom de la structure': 'Nom de la structure', 'Adresse postale': 'Adresse postale', 'Ville': 'Ville', 'Code Postal': 'Code Postal', 'L\'adresse email': 'L\'adresse email', 'Numéros de téléphone': 'Numéros de téléphone', 'Les services': 'Les services', 'Le lien de la fiche soliguide': 'Le lien de la fiche soliguide', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_Restaurantsocialetsolidaire_6.set('fieldAliases', {'fid': 'fid', 'rowId': 'rowId', 'Nom de la structure': 'Nom de la structure', 'Adresse postale': 'Adresse postale', 'Ville': 'Ville', 'Code Postal': 'Code Postal', 'L\'adresse email': 'L\'adresse email', 'Numéros de téléphone': 'Numéros de téléphone', 'Les services': 'Les services', 'Le lien de la fiche soliguide': 'Le lien de la fiche soliguide', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_Jardinsolidaire_7.set('fieldAliases', {'fid': 'fid', 'rowId': 'rowId', 'Nom de la structure': 'Nom de la structure', 'Adresse postale': 'Adresse postale', 'Ville': 'Ville', 'Code Postal': 'Code Postal', 'L\'adresse email': 'L\'adresse email', 'Numéros de téléphone': 'Numéros de téléphone', 'Les services': 'Les services', 'Le lien de la fiche soliguide': 'Le lien de la fiche soliguide', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_Espacefamille_8.set('fieldAliases', {'fid': 'fid', 'rowId': 'rowId', 'Nom de la structure': 'Nom de la structure', 'Adresse postale': 'Adresse postale', 'Ville': 'Ville', 'Code Postal': 'Code Postal', 'L\'adresse email': 'L\'adresse email', 'Numéros de téléphone': 'Numéros de téléphone', 'Les services': 'Les services', 'Le lien de la fiche soliguide': 'Le lien de la fiche soliguide', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_piceriesocialeetsolidaire_9.set('fieldAliases', {'fid': 'fid', 'rowId': 'rowId', 'Nom de la structure': 'Nom de la structure', 'Adresse postale': 'Adresse postale', 'Ville': 'Ville', 'Code Postal': 'Code Postal', 'L\'adresse email': 'L\'adresse email', 'Numéros de téléphone': 'Numéros de téléphone', 'Les services': 'Les services', 'Le lien de la fiche soliguide': 'Le lien de la fiche soliguide', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_piceriesolidaire_10.set('fieldAliases', {'fid': 'fid', 'rowId': 'rowId', 'Nom de la structure': 'Nom de la structure', 'Adresse postale': 'Adresse postale', 'Ville': 'Ville', 'Code Postal': 'Code Postal', 'L\'adresse email': 'L\'adresse email', 'Numéros de téléphone': 'Numéros de téléphone', 'Les services': 'Les services', 'Le lien de la fiche soliguide': 'Le lien de la fiche soliguide', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_piceriesociale_11.set('fieldAliases', {'fid': 'fid', 'rowId': 'rowId', 'Nom de la structure': 'Nom de la structure', 'Adresse postale': 'Adresse postale', 'Ville': 'Ville', 'Code Postal': 'Code Postal', 'L\'adresse email': 'L\'adresse email', 'Numéros de téléphone': 'Numéros de téléphone', 'Les services': 'Les services', 'Le lien de la fiche soliguide': 'Le lien de la fiche soliguide', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_Petitdjeuner_12.set('fieldAliases', {'fid': 'fid', 'rowId': 'rowId', 'Nom de la structure': 'Nom de la structure', 'Adresse postale': 'Adresse postale', 'Ville': 'Ville', 'Code Postal': 'Code Postal', 'L\'adresse email': 'L\'adresse email', 'Numéros de téléphone': 'Numéros de téléphone', 'Les services': 'Les services', 'Le lien de la fiche soliguide': 'Le lien de la fiche soliguide', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_Distributionrepas_13.set('fieldAliases', {'fid': 'fid', 'rowId': 'rowId', 'Nom de la structure': 'Nom de la structure', 'Adresse postale': 'Adresse postale', 'Ville': 'Ville', 'Code Postal': 'Code Postal', 'L\'adresse email': 'L\'adresse email', 'Numéros de téléphone': 'Numéros de téléphone', 'Les services': 'Les services', 'Le lien de la fiche soliguide': 'Le lien de la fiche soliguide', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_Cuisinepartage_14.set('fieldAliases', {'fid': 'fid', 'rowId': 'rowId', 'Nom de la structure': 'Nom de la structure', 'Adresse postale': 'Adresse postale', 'Ville': 'Ville', 'Code Postal': 'Code Postal', 'L\'adresse email': 'L\'adresse email', 'Numéros de téléphone': 'Numéros de téléphone', 'Les services': 'Les services', 'Le lien de la fiche soliguide': 'Le lien de la fiche soliguide', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_Colisbb_15.set('fieldAliases', {'fid': 'fid', 'rowId': 'rowId', 'Nom de la structure': 'Nom de la structure', 'Adresse postale': 'Adresse postale', 'Ville': 'Ville', 'Code Postal': 'Code Postal', 'L\'adresse email': 'L\'adresse email', 'Numéros de téléphone': 'Numéros de téléphone', 'Les services': 'Les services', 'Le lien de la fiche soliguide': 'Le lien de la fiche soliguide', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_Centreitinrant_16.set('fieldAliases', {'fid': 'fid', 'rowId': 'rowId', 'Nom de la structure': 'Nom de la structure', 'Adresse postale': 'Adresse postale', 'Ville': 'Ville', 'Code Postal': 'Code Postal', 'L\'adresse email': 'L\'adresse email', 'Numéros de téléphone': 'Numéros de téléphone', 'Les services': 'Les services', 'Le lien de la fiche soliguide': 'Le lien de la fiche soliguide', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_Ateliercuisine_17.set('fieldAliases', {'fid': 'fid', 'rowId': 'rowId', 'Nom de la structure': 'Nom de la structure', 'Adresse postale': 'Adresse postale', 'Ville': 'Ville', 'Code Postal': 'Code Postal', 'L\'adresse email': 'L\'adresse email', 'Numéros de téléphone': 'Numéros de téléphone', 'Les services': 'Les services', 'Le lien de la fiche soliguide': 'Le lien de la fiche soliguide', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_Accueildejour_18.set('fieldAliases', {'fid': 'fid', 'rowId': 'rowId', 'Nom de la structure': 'Nom de la structure', 'Adresse postale': 'Adresse postale', 'Ville': 'Ville', 'Code Postal': 'Code Postal', 'L\'adresse email': 'L\'adresse email', 'Numéros de téléphone': 'Numéros de téléphone', 'Les services': 'Les services', 'Le lien de la fiche soliguide': 'Le lien de la fiche soliguide', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_Panieralimentaire_19.set('fieldAliases', {'fid': 'fid', 'rowId': 'rowId', 'Nom de la structure': 'Nom de la structure', 'Adresse postale': 'Adresse postale', 'Ville': 'Ville', 'Code Postal': 'Code Postal', 'L\'adresse email': 'L\'adresse email', 'Numéros de téléphone': 'Numéros de téléphone', 'Les services': 'Les services', 'Le lien de la fiche soliguide': 'Le lien de la fiche soliguide', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_Camionitinrant_20.set('fieldAliases', {'fid': 'fid', 'rowId': 'rowId', 'Nom de la structure': 'Nom de la structure', 'Adresse postale': 'Adresse postale', 'Ville': 'Ville', 'Code Postal': 'Code Postal', 'L\'adresse email': 'L\'adresse email', 'Numéros de téléphone': 'Numéros de téléphone', 'Les services': 'Les services', 'Le lien de la fiche soliguide': 'Le lien de la fiche soliguide', 'Latitude': 'Latitude', 'Longitude': 'Longitude', });
lyr_CherContour_21.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'CODE_SIREN': 'CODE_SIREN', 'NOM': 'NOM', 'NATURE': 'NATURE', 'COMMUNE_ID': 'COMMUNE_ID', 'COMMUNE_NO': 'COMMUNE_NO', 'COMMUNE__1': 'COMMUNE__1', 'COMMUNE_IN': 'COMMUNE_IN', 'COMMUNE_ST': 'COMMUNE_ST', 'COMMUNE_PO': 'COMMUNE_PO', 'COMMUNE__2': 'COMMUNE__2', 'COMMUNE__3': 'COMMUNE__3', 'COMMUNE__4': 'COMMUNE__4', 'COMMUNE__5': 'COMMUNE__5', 'intfammono': 'intfammono', 'intfamnom': 'intfamnom', 'intper_seu': 'intper_seu', 'int_homseu': 'int_homseu', 'pers_seuls': 'pers_seuls', 'int_pers65': 'int_pers65', });
lyr_RisquedePrcariteAlimentaire_1.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'CODE_SIREN': 'TextEdit', 'NOM': 'TextEdit', 'NATURE': 'TextEdit', 'Population': 'Range', 'score_fina': 'TextEdit', 'Territoire': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', 'Estimation du public en risque': 'TextEdit', 'Public accueili': 'TextEdit', 'Dispositifs': 'TextEdit', });
lyr_VillesCher_2.set('fieldImages', {'Ville': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', });
lyr_VillesLoiret_3.set('fieldImages', {'Ville': 'TextEdit', 'X': 'TextEdit', 'Y': 'TextEdit', });
lyr_StrucutresCVL_4.set('fieldImages', {'fid': 'TextEdit', 'rowId': 'Range', 'Nom de la structure': 'TextEdit', 'Adresse postale': 'TextEdit', 'Ville': 'TextEdit', 'Code Postal': 'Range', 'L\'adresse email': 'TextEdit', 'Numéros de téléphone': 'TextEdit', 'Les services': 'TextEdit', 'Le lien de la fiche soliguide': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_Restaurantsocial_5.set('fieldImages', {'fid': 'TextEdit', 'rowId': 'Range', 'Nom de la structure': 'TextEdit', 'Adresse postale': 'TextEdit', 'Ville': 'TextEdit', 'Code Postal': 'Range', 'L\'adresse email': 'TextEdit', 'Numéros de téléphone': 'TextEdit', 'Les services': 'TextEdit', 'Le lien de la fiche soliguide': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_Restaurantsocialetsolidaire_6.set('fieldImages', {'fid': 'TextEdit', 'rowId': 'Range', 'Nom de la structure': 'TextEdit', 'Adresse postale': 'TextEdit', 'Ville': 'TextEdit', 'Code Postal': 'Range', 'L\'adresse email': 'TextEdit', 'Numéros de téléphone': 'TextEdit', 'Les services': 'TextEdit', 'Le lien de la fiche soliguide': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_Jardinsolidaire_7.set('fieldImages', {'fid': 'TextEdit', 'rowId': 'Range', 'Nom de la structure': 'TextEdit', 'Adresse postale': 'TextEdit', 'Ville': 'TextEdit', 'Code Postal': 'Range', 'L\'adresse email': 'TextEdit', 'Numéros de téléphone': 'TextEdit', 'Les services': 'TextEdit', 'Le lien de la fiche soliguide': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_Espacefamille_8.set('fieldImages', {'fid': 'TextEdit', 'rowId': 'Range', 'Nom de la structure': 'TextEdit', 'Adresse postale': 'TextEdit', 'Ville': 'TextEdit', 'Code Postal': 'Range', 'L\'adresse email': 'TextEdit', 'Numéros de téléphone': 'TextEdit', 'Les services': 'TextEdit', 'Le lien de la fiche soliguide': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_piceriesocialeetsolidaire_9.set('fieldImages', {'fid': 'TextEdit', 'rowId': 'Range', 'Nom de la structure': 'TextEdit', 'Adresse postale': 'TextEdit', 'Ville': 'TextEdit', 'Code Postal': 'Range', 'L\'adresse email': 'TextEdit', 'Numéros de téléphone': 'TextEdit', 'Les services': 'TextEdit', 'Le lien de la fiche soliguide': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_piceriesolidaire_10.set('fieldImages', {'fid': 'TextEdit', 'rowId': 'Range', 'Nom de la structure': 'TextEdit', 'Adresse postale': 'TextEdit', 'Ville': 'TextEdit', 'Code Postal': 'Range', 'L\'adresse email': 'TextEdit', 'Numéros de téléphone': 'TextEdit', 'Les services': 'TextEdit', 'Le lien de la fiche soliguide': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_piceriesociale_11.set('fieldImages', {'fid': 'TextEdit', 'rowId': 'Range', 'Nom de la structure': 'TextEdit', 'Adresse postale': 'TextEdit', 'Ville': 'TextEdit', 'Code Postal': 'Range', 'L\'adresse email': 'TextEdit', 'Numéros de téléphone': 'TextEdit', 'Les services': 'TextEdit', 'Le lien de la fiche soliguide': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_Petitdjeuner_12.set('fieldImages', {'fid': 'TextEdit', 'rowId': 'Range', 'Nom de la structure': 'TextEdit', 'Adresse postale': 'TextEdit', 'Ville': 'TextEdit', 'Code Postal': 'Range', 'L\'adresse email': 'TextEdit', 'Numéros de téléphone': 'TextEdit', 'Les services': 'TextEdit', 'Le lien de la fiche soliguide': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_Distributionrepas_13.set('fieldImages', {'fid': 'TextEdit', 'rowId': 'Range', 'Nom de la structure': 'TextEdit', 'Adresse postale': 'TextEdit', 'Ville': 'TextEdit', 'Code Postal': 'Range', 'L\'adresse email': 'TextEdit', 'Numéros de téléphone': 'TextEdit', 'Les services': 'TextEdit', 'Le lien de la fiche soliguide': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_Cuisinepartage_14.set('fieldImages', {'fid': 'TextEdit', 'rowId': 'Range', 'Nom de la structure': 'TextEdit', 'Adresse postale': 'TextEdit', 'Ville': 'TextEdit', 'Code Postal': 'Range', 'L\'adresse email': 'TextEdit', 'Numéros de téléphone': 'TextEdit', 'Les services': 'TextEdit', 'Le lien de la fiche soliguide': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_Colisbb_15.set('fieldImages', {'fid': 'TextEdit', 'rowId': 'Range', 'Nom de la structure': 'TextEdit', 'Adresse postale': 'TextEdit', 'Ville': 'TextEdit', 'Code Postal': 'Range', 'L\'adresse email': 'TextEdit', 'Numéros de téléphone': 'TextEdit', 'Les services': 'TextEdit', 'Le lien de la fiche soliguide': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_Centreitinrant_16.set('fieldImages', {'fid': 'TextEdit', 'rowId': 'Range', 'Nom de la structure': 'TextEdit', 'Adresse postale': 'TextEdit', 'Ville': 'TextEdit', 'Code Postal': 'Range', 'L\'adresse email': 'TextEdit', 'Numéros de téléphone': 'TextEdit', 'Les services': 'TextEdit', 'Le lien de la fiche soliguide': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_Ateliercuisine_17.set('fieldImages', {'fid': 'TextEdit', 'rowId': 'Range', 'Nom de la structure': 'TextEdit', 'Adresse postale': 'TextEdit', 'Ville': 'TextEdit', 'Code Postal': 'Range', 'L\'adresse email': 'TextEdit', 'Numéros de téléphone': 'TextEdit', 'Les services': 'TextEdit', 'Le lien de la fiche soliguide': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_Accueildejour_18.set('fieldImages', {'fid': 'TextEdit', 'rowId': 'Range', 'Nom de la structure': 'TextEdit', 'Adresse postale': 'TextEdit', 'Ville': 'TextEdit', 'Code Postal': 'Range', 'L\'adresse email': 'TextEdit', 'Numéros de téléphone': 'TextEdit', 'Les services': 'TextEdit', 'Le lien de la fiche soliguide': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_Panieralimentaire_19.set('fieldImages', {'fid': 'TextEdit', 'rowId': 'Range', 'Nom de la structure': 'TextEdit', 'Adresse postale': 'TextEdit', 'Ville': 'TextEdit', 'Code Postal': 'Range', 'L\'adresse email': 'TextEdit', 'Numéros de téléphone': 'TextEdit', 'Les services': 'TextEdit', 'Le lien de la fiche soliguide': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_Camionitinrant_20.set('fieldImages', {'fid': 'TextEdit', 'rowId': 'Range', 'Nom de la structure': 'TextEdit', 'Adresse postale': 'TextEdit', 'Ville': 'TextEdit', 'Code Postal': 'Range', 'L\'adresse email': 'TextEdit', 'Numéros de téléphone': 'TextEdit', 'Les services': 'TextEdit', 'Le lien de la fiche soliguide': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', });
lyr_CherContour_21.set('fieldImages', {'fid': 'TextEdit', 'ID': 'TextEdit', 'CODE_SIREN': 'TextEdit', 'NOM': 'TextEdit', 'NATURE': 'TextEdit', 'COMMUNE_ID': 'TextEdit', 'COMMUNE_NO': 'TextEdit', 'COMMUNE__1': 'TextEdit', 'COMMUNE_IN': 'TextEdit', 'COMMUNE_ST': 'TextEdit', 'COMMUNE_PO': 'Range', 'COMMUNE__2': 'TextEdit', 'COMMUNE__3': 'TextEdit', 'COMMUNE__4': 'TextEdit', 'COMMUNE__5': 'TextEdit', 'intfammono': 'TextEdit', 'intfamnom': 'TextEdit', 'intper_seu': 'TextEdit', 'int_homseu': 'TextEdit', 'pers_seuls': 'TextEdit', 'int_pers65': 'TextEdit', });
lyr_RisquedePrcariteAlimentaire_1.set('fieldLabels', {'fid': 'hidden field', 'ID': 'hidden field', 'CODE_SIREN': 'hidden field', 'NOM': 'inline label - always visible', 'NATURE': 'hidden field', 'Population': 'inline label - visible with data', 'score_fina': 'hidden field', 'Territoire': 'hidden field', 'layer': 'hidden field', 'path': 'hidden field', 'Estimation du public en risque': 'inline label - visible with data', 'Public accueili': 'inline label - visible with data', 'Dispositifs': 'inline label - visible with data', });
lyr_VillesCher_2.set('fieldLabels', {'Ville': 'inline label - visible with data', 'X': 'inline label - visible with data', 'Y': 'inline label - visible with data', });
lyr_VillesLoiret_3.set('fieldLabels', {'Ville': 'inline label - visible with data', 'X': 'inline label - visible with data', 'Y': 'inline label - visible with data', });
lyr_StrucutresCVL_4.set('fieldLabels', {'fid': 'no label', 'rowId': 'no label', 'Nom de la structure': 'no label', 'Adresse postale': 'no label', 'Ville': 'no label', 'Code Postal': 'no label', 'L\'adresse email': 'no label', 'Numéros de téléphone': 'no label', 'Les services': 'no label', 'Le lien de la fiche soliguide': 'no label', 'Latitude': 'no label', 'Longitude': 'no label', });
lyr_Restaurantsocial_5.set('fieldLabels', {'fid': 'hidden field', 'rowId': 'hidden field', 'Nom de la structure': 'inline label - visible with data', 'Adresse postale': 'inline label - visible with data', 'Ville': 'hidden field', 'Code Postal': 'hidden field', 'L\'adresse email': 'inline label - visible with data', 'Numéros de téléphone': 'inline label - visible with data', 'Les services': 'inline label - visible with data', 'Le lien de la fiche soliguide': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_Restaurantsocialetsolidaire_6.set('fieldLabels', {'fid': 'hidden field', 'rowId': 'hidden field', 'Nom de la structure': 'inline label - visible with data', 'Adresse postale': 'inline label - visible with data', 'Ville': 'hidden field', 'Code Postal': 'hidden field', 'L\'adresse email': 'inline label - visible with data', 'Numéros de téléphone': 'inline label - visible with data', 'Les services': 'inline label - visible with data', 'Le lien de la fiche soliguide': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_Jardinsolidaire_7.set('fieldLabels', {'fid': 'hidden field', 'rowId': 'hidden field', 'Nom de la structure': 'inline label - visible with data', 'Adresse postale': 'inline label - visible with data', 'Ville': 'hidden field', 'Code Postal': 'hidden field', 'L\'adresse email': 'inline label - visible with data', 'Numéros de téléphone': 'inline label - visible with data', 'Les services': 'inline label - visible with data', 'Le lien de la fiche soliguide': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_Espacefamille_8.set('fieldLabels', {'fid': 'hidden field', 'rowId': 'hidden field', 'Nom de la structure': 'inline label - visible with data', 'Adresse postale': 'inline label - visible with data', 'Ville': 'hidden field', 'Code Postal': 'hidden field', 'L\'adresse email': 'inline label - visible with data', 'Numéros de téléphone': 'inline label - visible with data', 'Les services': 'inline label - visible with data', 'Le lien de la fiche soliguide': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_piceriesocialeetsolidaire_9.set('fieldLabels', {'fid': 'hidden field', 'rowId': 'hidden field', 'Nom de la structure': 'inline label - visible with data', 'Adresse postale': 'inline label - visible with data', 'Ville': 'hidden field', 'Code Postal': 'inline label - visible with data', 'L\'adresse email': 'inline label - visible with data', 'Numéros de téléphone': 'inline label - visible with data', 'Les services': 'inline label - visible with data', 'Le lien de la fiche soliguide': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_piceriesolidaire_10.set('fieldLabels', {'fid': 'hidden field', 'rowId': 'hidden field', 'Nom de la structure': 'inline label - visible with data', 'Adresse postale': 'inline label - visible with data', 'Ville': 'hidden field', 'Code Postal': 'hidden field', 'L\'adresse email': 'inline label - visible with data', 'Numéros de téléphone': 'inline label - visible with data', 'Les services': 'inline label - visible with data', 'Le lien de la fiche soliguide': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_piceriesociale_11.set('fieldLabels', {'fid': 'hidden field', 'rowId': 'hidden field', 'Nom de la structure': 'inline label - visible with data', 'Adresse postale': 'inline label - visible with data', 'Ville': 'hidden field', 'Code Postal': 'hidden field', 'L\'adresse email': 'inline label - visible with data', 'Numéros de téléphone': 'inline label - visible with data', 'Les services': 'inline label - visible with data', 'Le lien de la fiche soliguide': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_Petitdjeuner_12.set('fieldLabels', {'fid': 'hidden field', 'rowId': 'hidden field', 'Nom de la structure': 'inline label - visible with data', 'Adresse postale': 'inline label - visible with data', 'Ville': 'hidden field', 'Code Postal': 'hidden field', 'L\'adresse email': 'inline label - visible with data', 'Numéros de téléphone': 'inline label - visible with data', 'Les services': 'inline label - visible with data', 'Le lien de la fiche soliguide': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_Distributionrepas_13.set('fieldLabels', {'fid': 'hidden field', 'rowId': 'hidden field', 'Nom de la structure': 'inline label - visible with data', 'Adresse postale': 'inline label - visible with data', 'Ville': 'hidden field', 'Code Postal': 'hidden field', 'L\'adresse email': 'inline label - visible with data', 'Numéros de téléphone': 'inline label - visible with data', 'Les services': 'inline label - visible with data', 'Le lien de la fiche soliguide': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_Cuisinepartage_14.set('fieldLabels', {'fid': 'hidden field', 'rowId': 'hidden field', 'Nom de la structure': 'inline label - visible with data', 'Adresse postale': 'inline label - visible with data', 'Ville': 'hidden field', 'Code Postal': 'hidden field', 'L\'adresse email': 'inline label - visible with data', 'Numéros de téléphone': 'inline label - visible with data', 'Les services': 'inline label - visible with data', 'Le lien de la fiche soliguide': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_Colisbb_15.set('fieldLabels', {'fid': 'hidden field', 'rowId': 'hidden field', 'Nom de la structure': 'inline label - visible with data', 'Adresse postale': 'inline label - visible with data', 'Ville': 'hidden field', 'Code Postal': 'hidden field', 'L\'adresse email': 'inline label - visible with data', 'Numéros de téléphone': 'inline label - visible with data', 'Les services': 'inline label - visible with data', 'Le lien de la fiche soliguide': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_Centreitinrant_16.set('fieldLabels', {'fid': 'hidden field', 'rowId': 'hidden field', 'Nom de la structure': 'inline label - visible with data', 'Adresse postale': 'inline label - visible with data', 'Ville': 'hidden field', 'Code Postal': 'hidden field', 'L\'adresse email': 'inline label - visible with data', 'Numéros de téléphone': 'inline label - visible with data', 'Les services': 'inline label - visible with data', 'Le lien de la fiche soliguide': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_Ateliercuisine_17.set('fieldLabels', {'fid': 'hidden field', 'rowId': 'hidden field', 'Nom de la structure': 'inline label - visible with data', 'Adresse postale': 'inline label - visible with data', 'Ville': 'hidden field', 'Code Postal': 'hidden field', 'L\'adresse email': 'inline label - visible with data', 'Numéros de téléphone': 'inline label - visible with data', 'Les services': 'inline label - visible with data', 'Le lien de la fiche soliguide': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_Accueildejour_18.set('fieldLabels', {'fid': 'hidden field', 'rowId': 'hidden field', 'Nom de la structure': 'inline label - visible with data', 'Adresse postale': 'inline label - visible with data', 'Ville': 'hidden field', 'Code Postal': 'hidden field', 'L\'adresse email': 'inline label - visible with data', 'Numéros de téléphone': 'inline label - visible with data', 'Les services': 'inline label - visible with data', 'Le lien de la fiche soliguide': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_Panieralimentaire_19.set('fieldLabels', {'fid': 'hidden field', 'rowId': 'hidden field', 'Nom de la structure': 'inline label - visible with data', 'Adresse postale': 'inline label - visible with data', 'Ville': 'hidden field', 'Code Postal': 'hidden field', 'L\'adresse email': 'inline label - visible with data', 'Numéros de téléphone': 'inline label - visible with data', 'Les services': 'inline label - visible with data', 'Le lien de la fiche soliguide': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_Camionitinrant_20.set('fieldLabels', {'fid': 'hidden field', 'rowId': 'hidden field', 'Nom de la structure': 'inline label - visible with data', 'Adresse postale': 'inline label - visible with data', 'Ville': 'hidden field', 'Code Postal': 'hidden field', 'L\'adresse email': 'inline label - visible with data', 'Numéros de téléphone': 'inline label - visible with data', 'Les services': 'inline label - visible with data', 'Le lien de la fiche soliguide': 'inline label - visible with data', 'Latitude': 'hidden field', 'Longitude': 'hidden field', });
lyr_CherContour_21.set('fieldLabels', {'fid': 'inline label - visible with data', 'ID': 'inline label - visible with data', 'CODE_SIREN': 'inline label - visible with data', 'NOM': 'inline label - visible with data', 'NATURE': 'inline label - visible with data', 'COMMUNE_ID': 'inline label - visible with data', 'COMMUNE_NO': 'inline label - visible with data', 'COMMUNE__1': 'inline label - visible with data', 'COMMUNE_IN': 'inline label - visible with data', 'COMMUNE_ST': 'inline label - visible with data', 'COMMUNE_PO': 'inline label - visible with data', 'COMMUNE__2': 'inline label - visible with data', 'COMMUNE__3': 'inline label - visible with data', 'COMMUNE__4': 'inline label - visible with data', 'COMMUNE__5': 'inline label - visible with data', 'intfammono': 'inline label - visible with data', 'intfamnom': 'inline label - visible with data', 'intper_seu': 'inline label - visible with data', 'int_homseu': 'inline label - visible with data', 'pers_seuls': 'inline label - visible with data', 'int_pers65': 'inline label - visible with data', });
lyr_CherContour_21.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});