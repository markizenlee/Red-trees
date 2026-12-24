import ringFloralOnModel from "../../assets/products/rings/ring-floral-on-model.webp";
import ringGemstoneIvory from "../../assets/products/rings/ring-gemstone-ivory.webp";
import ringGoldenLeaf from "../../assets/products/rings/ring-golden-leaf.webp";
import ringStackedOnHand from "../../assets/products/rings/ring-stacked-on-hand.webp";

import earringsCrystalTeardropPlainNavy from "../../assets/products/earrings/earrings-crystal-teardrop-plain-navy.webp";
import earringsFloralDrops from "../../assets/products/earrings/earrings-floral-drops.webp";
import earringsGoldOnBlush from "../../assets/products/earrings/earrings-gold-on-blush.webp";
import earringsOnModel from "../../assets/products/earrings/earrings-on-model.webp";

import necklaceBlueEyePendant from "../../assets/products/necklaces/necklace-blue-eye-pendant.webp";
import necklaceHeartPendantsIvory from "../../assets/products/necklaces/necklace-heart-pendants-ivory.webp";
import necklacePearlButterfly from "../../assets/products/necklaces/necklace-pearl-butterfly.webp";
import necklacePendantModel from "../../assets/products/necklaces/necklace-pendant-model.webp";

import setCrystalOnModel from "../../assets/products/necklace-sets/set-crystal-on-model.webp";
import setEmeraldFloralChampagne from "../../assets/products/necklace-sets/set-emerald-floral-champagne.webp";
import setFloralOnModel from "../../assets/products/necklace-sets/set-floral-on-model.webp";
import setTeardropPendantsIvory from "../../assets/products/necklace-sets/set-teardrop-pendants-ivory.webp";

import braceletsCircleLinksPaleBlush from "../../assets/products/bracelets/bracelets-circle-links-pale-blush.webp";
import braceletsCrystalLinksLimestone from "../../assets/products/bracelets/bracelets-crystal-links-limestone.webp";
import braceletsDelicateOnWrist from "../../assets/products/bracelets/bracelets-delicate-on-wrist.webp";
import braceletsStackedCrystalsWhite from "../../assets/products/bracelets/bracelets-stacked-crystals-white.webp";

import banglesGoldDisplay from "../../assets/products/bangles/bangles-gold-display.webp";
import banglesMinimalAndRingsWhite from "../../assets/products/bangles/bangles-minimal-and-rings-white.webp";
import banglesOpenCuffsCharcoal from "../../assets/products/bangles/bangles-open-cuffs-charcoal.webp";
import banglesWideCrystalAndRingsChampagne from "../../assets/products/bangles/bangles-wide-crystal-and-rings-champagne.webp";

function createProduct(id, name, src) {
    return {
        id,
        name,
        image: { src, label: name }
    };
}

const productCategories = [
    {
        id: "rings",
        name: "Rings",
        introduction: "Sculptural silhouettes and delicate details designed to bring a polished finish to every gesture.",
        products: [
            createProduct("ring-01", "Floral ring worn on a hand", ringFloralOnModel),
            createProduct("ring-04", "Stacked gold and silver-tone rings on a hand", ringStackedOnHand),
            createProduct("ring-02", "Green, blue and yellow gemstone rings with crystal halos", ringGemstoneIvory),
            createProduct("ring-03", "Gold-tone leaf ring", ringGoldenLeaf)
        ]
    },
    {
        id: "earrings",
        name: "Earrings",
        introduction: "From subtle shimmer to expressive movement, these pieces frame the face with modern elegance.",
        products: [
            createProduct("earring-01", "Pearl teardrop earrings in gold and silver tones", earringsCrystalTeardropPlainNavy),
            createProduct("earring-04", "Round crystal stud earrings on a model", earringsOnModel),
            createProduct("earring-02", "Spiral drop earrings in rose gold and gold tones", earringsFloralDrops),
            createProduct("earring-03", "Gold-tone geometric drop earrings", earringsGoldOnBlush)
        ]
    },
    {
        id: "necklaces",
        name: "Necklaces",
        introduction: "Refined chains and expressive pendants created to layer, shine, and become part of your daily rhythm.",
        products: [
            createProduct("necklace-01", "Blue eye pendant on a fine chain", necklaceBlueEyePendant),
            createProduct("necklace-02", "Gold and silver-tone heart pendants", necklaceHeartPendantsIvory),
            createProduct("necklace-04", "Layered necklaces with a dark pendant", necklacePendantModel),
            createProduct("necklace-03", "Pearl necklace with a butterfly pendant", necklacePearlButterfly)
        ]
    },
    {
        id: "necklace-sets",
        name: "Necklace Sets",
        introduction: "Layered pairings and coordinated silhouettes designed to bring balance and effortless polish to the neckline.",
        products: [
            createProduct("necklace-set-01", "Layered crystal necklaces with matching drop earrings", setCrystalOnModel),
            createProduct("necklace-set-02", "Green floral necklace and matching earrings", setEmeraldFloralChampagne),
            createProduct("necklace-set-03", "Gold and silver-tone floral necklace sets", setFloralOnModel),
            createProduct("necklace-set-04", "Teardrop pendant necklaces and matching earrings", setTeardropPendantsIvory)
        ]
    },
    {
        id: "bracelets",
        name: "Bracelets",
        introduction: "Polished lines and delicate movement designed to bring effortless detail to the wrist.",
        products: [
            createProduct("bracelet-01", "Chain bracelets with open circular links", braceletsCircleLinksPaleBlush),
            createProduct("bracelet-02", "Gold and silver-tone bracelets with white square links", braceletsCrystalLinksLimestone),
            createProduct("bracelet-03", "Delicate floral bracelets on two wrists", braceletsDelicateOnWrist),
            createProduct("bracelet-04", "Stacked crystal bracelets with heart and flower motifs", braceletsStackedCrystalsWhite)
        ]
    },
    {
        id: "bangles",
        name: "Bangles",
        introduction: "Sculptural circles and polished contours made to shine alone or build a graceful, expressive stack.",
        products: [
            createProduct("bangle-02", "Crossover bangles with matching rings", banglesMinimalAndRingsWhite),
            createProduct("bangle-03", "Beaded open cuffs with round ends", banglesOpenCuffsCharcoal),
            createProduct("bangle-04", "Wide crystal bangles with matching rings", banglesWideCrystalAndRingsChampagne),
            createProduct("bangle-01", "Gold-tone bangles on display", banglesGoldDisplay)
        ]
    }
];

export default productCategories;
