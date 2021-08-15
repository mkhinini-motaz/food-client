import React from 'react';
import { LOCAL, LOCAL_CURRENCY, PRODUCT } from '../constants';
import { defaultLang, translate, translateFromObject } from '../i18n';

/**
 * @param amount                {number}
 * @param selectedLang          {string}
 * @param selectedLangWriteFrom {string}
 *
 * @returns {string}
 */
export function formatMoneyDisplay(amount, selectedLang = defaultLang.code, selectedLangWriteFrom = defaultLang.writeFrom) {
    let formatter = new Intl.NumberFormat(LOCAL, {
        style: 'currency',
        currency: LOCAL_CURRENCY,
    });

    if (selectedLangWriteFrom === 'right') {
        return formatter.format(amount / 1000).replace(LOCAL_CURRENCY, '') + ' ' +
            translate(LOCAL_CURRENCY, selectedLang, true);
    }

    return formatter.format(amount / 1000).replace(LOCAL_CURRENCY, '') + ' ' + translate(LOCAL_CURRENCY, selectedLang, true);
}

/**
 * @param {string} phone
 *
 * @returns {string} phone number without white spaces or parenthesis
 */
export function shortPhone(phone) {
    return phone.replace('(', '')
        .replace(')', '')
        .replace(/\s*/g, '',);
}

/**
 * @returns {string}
 */
export function clientAccessToken() {
    return 'Bearer ' + (localStorage.getItem('client_access_token') || '');
}


/**
 * Formats a unixTimestamp to be shown in the following format ('d/m/y') in client timezone
 *
 * @param unixTimestamp {int}
 *
 * @returns {string} formatted date
 */
export const formatDate = (unixTimestamp) => {
    const date = (new Date(unixTimestamp * 1000));
    const day = date.getDate().toString().length > 1 ? date.getDate() : '0' + date.getDate();
    let month = date.getMonth() + 1;
    month = month.toString().length > 1 ? month : '0' + month;

    return day + '/' + month + '/' + date.getFullYear().toString();
};

/**
 * Formats today's date in the following format ('d/m/y') in client timezone
 *
 * @returns {string} formatted date
 */
export const formattedTodayDate = () => {
    return formatDate(Date.now() / 1000);
};

/**
 * Formats a timestamp to be shown in the following format ('H\hi') in client timezone
 *
 * @param timestamp {int}
 *
 * @returns {string} formatted date
 */
export const formatTime = (timestamp) => {
    const date = (new Date(timestamp * 1000));
    let hours = date.getHours();
    hours = hours.toString().length > 1 ? hours : '0' + hours;
    let  minutes = date.getMinutes();
    minutes = minutes.toString().length > 1 ? minutes : '0' + minutes;

    return hours + ':' + minutes;
}

/**
 * Formats a timestamp to be shown in the following format ('d.m.y H\hi') in client timezone
 *
 * @param timestamp {int}
 *
 * @returns {string} formatted date
 */
export const formatDateTime = (timestamp) => {
    return formatDate(timestamp) + ' ' + formatTime(timestamp);
};

/**
 * @param products       {array}
 * @param address        {object}
 * @param promoCode      {object}
 * @param additionalNote {string}
 *
 * @returns {{ delivery_latitude: float, delivery_longitude: float }}
 */
export const cartReducerDataToOrderSubmitData = ({products, address, promoCode, additionalNote}) => {
    const data = {
        delivery_latitude: address.lat,
        delivery_longitude: address.lng,
    };

    if (additionalNote) {
        data.additional_note = additionalNote;
    }
    if (promoCode) {
        data.promo_code_id = promoCode.id;
    }

    const productsToSubmit = [];
    let productToSubmit;
    for (let product of products) {
        productToSubmit = {
            id: product.product_id,
            product_count: product.product_count,
        };

        if (product.ingredients) {
            productToSubmit.ingredients = [];
            for (let ingredient of product.ingredients) {
                productToSubmit.ingredients.push({
                    id: ingredient.id,
                    quantity: ingredient.quantity,
                });
            }
        }

        productsToSubmit.push(product);
    }
    data.products = productsToSubmit;
    return data;
};

/**
 * @param product         {object}
 * @param productCartInfo {object}
 *
 * @returns {number}
 */
export const productPrice = (product, productCartInfo) => {
    let price = product.price;
    if (product.type === PRODUCT.TYPE_WITH_OPTIONS) {
        for (let ingredient of productCartInfo.ingredients) {
            price += ingredient.price;
        }
    }

    return price * productCartInfo.product_count;
};

/**
 * @param ingredient            {object}
 * @param selectedLang          {string}
 * @param selectedLangWriteFrom {string}
 *
 * @returns {string}
 */
export const ingredientOutput = (ingredient, selectedLang, selectedLangWriteFrom) => {
    let ingredientOutput = translateFromObject(ingredient.name, selectedLang, true);
    if (ingredient.quantity) {
        ingredientOutput += ' ' + '+'.repeat(ingredient.quantity);
    }
    if (ingredient.price) {
        ingredientOutput += ' (+' + formatMoneyDisplay(ingredient.price, selectedLang, selectedLangWriteFrom) + ')';
    }
    return ingredientOutput;
};

/**
 * @param ingredients {array}
 */
export const indexIngredientsByCategory = ingredients => {
    const indexedIngredients = {};
    for (let ingredient of ingredients) {
        if (Array.isArray(indexedIngredients[ingredient.ingredient_category_id])) {
            indexedIngredients[ingredient.ingredient_category_id].push(ingredient);
        } else {
            indexedIngredients[ingredient.ingredient_category_id] = [ ingredient ];
        }
    }

    return indexedIngredients;
};

/**
 * @param ingredientCategory {object}
 *
 * @returns {{severity: string, messageParams: {ingredientCategoryName: *, ingredientCount: *}, message: string}}
 * @constructor
 */
export const SnackBarErrorMinIngredients = ingredientCategory => ({
    message: 'ingredient:min:count',
    messageParams: {
        ingredientCount: ingredientCategory.min_ingredients,
        ingredientCategoryName: ingredientCategory.name,
    },
    severity: 'error'
});

/**
 * @param ingredientCategory {object}
 *
 * @returns {{severity: string, messageParams: {ingredientCategoryName: *, ingredientCount: *}, message: string}}
 * @constructor
 */
export const SnackBarErrorMaxIngredients = ingredientCategory => ({
    message: 'ingredient:max:count',
    messageParams: {
        ingredientCount: ingredientCategory.max_ingredients,
        ingredientCategoryName: ingredientCategory.name,
    },
    severity: 'error'
});

/**
 * clears local storage history every day
 */
export const clearLocalStorage = () => {
    if (!! localStorage.getItem('cleared_' + formattedTodayDate())) {
        return;
    }

    localStorage.clear();
    localStorage.setItem('cleared_' + formattedTodayDate(), 'true');
    window.location.reload();
};
