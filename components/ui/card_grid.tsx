import React from "react";
import Card from "./Card1";
import logo from "./LOGO 1.png";

function CardGrid() {
    return (
        <div className="flex flex-wrap justify-center gap-6 p-6">
            <Card
                title="Infused With Signature Floral Scent"
                description="Your clothes deserve freshness that feels like new. Freshness that stays and uplifting your confidence "
                hoverImage="/images/shirt.png" />

            <Card
                
                title="Smartly Priced, Exceptionally Formulated"
                description="Premium-quality surfactants and biodegradable ingredients — all at a fair price. No compromises."
                hoverImage="/images/saving.png" />

            <Card
                title=" PureRinse Tech, Soft on Skin"
                description=" Rinses completely, leaving no harmful residue — gentle and safe for kids, babies, families, and sensitive skin."
                hoverImage="/images/mother_baby.png" />

            <Card
                title=" QuickFoam Rinse Technology"
                description="Fast foaming & rinsing — reduces water use by up to 30%, saving every precious drop and the planet."
                hoverImage="/images/wahing_machine.png" />

            <Card
                title="Advanced Triple-Action Clean"
                description="Breaks down stains at the root with deep micro-penetration — from collars to cuffs, yet gentle."
                hoverImage="/images/febric.png" />

            <Card
                title="Next-Gen ColorLock+ Protection"
                description="Special polymers protect fibers from dullness and fading. brighter whits  and  vibrant colors."
                hoverImage="/images/dry.png" />
        </div>
    );
}

export default CardGrid;
