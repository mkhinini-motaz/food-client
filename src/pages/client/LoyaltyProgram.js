import React from 'react';
import LoyaltyPoints from "../../components/loyalty/LoyaltyPoints";
import LoyaltyActions from "../../components/loyalty/LoyaltyActions";

export default function LoyaltyProgram(props) {
    return (
        <div>
            <LoyaltyPoints />
            <LoyaltyActions />
        </div>
    );
}
