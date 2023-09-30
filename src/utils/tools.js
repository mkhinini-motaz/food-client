import React from 'react';
import { LOCAL, LOCAL_CURRENCY, PRODUCT } from '../constants';
import { defaultLang, translate, translateFromObject } from '../i18n';
import { deg2rad } from "./location";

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
 * @param separator     {string}
 *
 * @returns {string} formatted date
 */
export const formatDate = (unixTimestamp, separator = '/') => {
    const date = (new Date(unixTimestamp * 1000));
    const day = date.getDate().toString().length > 1 ? date.getDate() : '0' + date.getDate();
    let month = date.getMonth() + 1;
    month = month.toString().length > 1 ? month : '0' + month;

    return day + separator + month + separator + date.getFullYear().toString();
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
export const cartReducerDataToOrderSubmitData = ({products, address, promoCode, additionalNote, type}) => {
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
    if (type) {
        data.type = type;
    }

    const productsToSubmit = [];
    let productToSubmit;
    for (let product of products) {
        productToSubmit = {
            id: product.product_id,
            product_count: product.product_count,
        };

        if (product.options) {
            productToSubmit.options = [];
            for (let option of product.options) {
                productToSubmit.options.push({
                    id: option.id,
                    quantity: option.quantity,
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
        for (let option of productCartInfo.options) {
            if (option.price) {
                price += option.price;
            }
        }
    }

    if (product.type === PRODUCT.TYPE_WEIGHTABLE) {
        return (price / 1000) * productCartInfo.product_count;
    }

    return price * productCartInfo.product_count;
};

/**
 * @param option            {object}
 * @param selectedLang          {string}
 * @param selectedLangWriteFrom {string}
 *
 * @returns {string}
 */
export const optionOutput = (option, selectedLang, selectedLangWriteFrom) => {
    let optionOutput = translateFromObject(option.name, selectedLang, true);
    if (option.quantity) {
        optionOutput += ' ' + '+'.repeat(option.quantity);
    }
    if (option.price) {
        optionOutput += ' (+' + formatMoneyDisplay(option.price, selectedLang, selectedLangWriteFrom) + ')';
    }
    return optionOutput;
};

/**
 * @param options {array}
 */
export const indexOptionsByGroup = options => {
    const indexedOptions = {};
    for (let option of options) {
        if (Array.isArray(indexedOptions[option.option_group_id])) {
            indexedOptions[option.option_group_id].push(option);
        } else {
            indexedOptions[option.option_group_id] = [ option ];
        }
    }

    return indexedOptions;
};

/**
 * @param optionGroup {object}
 *
 * @returns {{severity: string, messageParams: {optionGroupName: *, optionCount: *}, message: string}}
 * @constructor
 */
export const SnackBarErrorMinOptions = optionGroup => ({
    message: 'option:min:count',
    messageParams: {
        optionCount: optionGroup.min_options,
        optionGroupName: optionGroup.name,
    },
    severity: 'error'
});

/**
 * @param optionGroup {object}
 *
 * @returns {{severity: string, messageParams: {optionGroupName: *, optionCount: *}, message: string}}
 * @constructor
 */
export const SnackBarErrorMaxOptions = optionGroup => ({
    message: 'option:max:count',
    messageParams: {
        optionCount: optionGroup.max_options,
        optionGroupName: optionGroup.name,
    },
    severity: 'error'
});

/**
 * clears local storage history every day
 */
export const clearLocalStorage = () => {
    if (!! localStorage.getItem('cleared_' + formattedTodayDate())) {
        return true;
    }

    localStorage.clear();
    localStorage.setItem('cleared_' + formattedTodayDate(), 'true');
    window.location.reload();
};

/**
 * resolves current query params
 *
 * @returns {URLSearchParams}
 */
export const queryParams = () => {
    return (new URLSearchParams(window.location.search));
};

/**
 *
 * @param numOfYears {int}
 * @param date {Date}
 *
 * @returns {Date}
 */
export const subtractYears = (numOfYears, date = new Date()) => {
    const dateCopy = new Date(date.getTime());

    dateCopy.setFullYear(dateCopy.getFullYear() - numOfYears);

    return dateCopy;
};

/**
 *
 * @param phone {string}
 *
 * @returns {string}
 */
export const formatLocalPhoneNumber = (phone) => {
    phone = phone.replace(' ', '');
    const match = phone.match(/(\+216)([0-9]{2})([0-9]{3})([0-9]{3})/)
    if (! match) {
        return phone;
    }

    return match[2] + ' ' + match[3] + ' ' + match[4];
};


/**
 * @param product {object}
 *
 * @returns {number}
 */
export const productPriceForDialog = (product) => {
    let price = product.price;
    if (product.type === PRODUCT.TYPE_WITH_OPTIONS) {
        for (let option of product.options) {
            if (option.price) {
                price += option.price;
            }
        }
    }

    if (product.type === PRODUCT.TYPE_WEIGHTABLE) {
        return (price / 1000) * product.product_count;
    }

    return price * product.product_count;
};

/**
 *
 * @param lat2
 * @param lng2
 * @returns {number}
 */
export function distanceFromGhostChefInKm(lat2, lng2) {
    const lat1 = 35.7312178;
    const lng1 = 10.5801707;
    const R = 6371; // Radius of the earth in km
    const dLat = deg2rad(lat2-lat1);  // deg2rad below
    const dLon = deg2rad(lng2-lng1);
    const a =
        Math.sin(dLat/2) * Math.sin(dLat/2) +
        Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
        Math.sin(dLon/2) * Math.sin(dLon/2)
    ;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    const d = R * c; // Distance in km
    return d;
}

/**
 *
 * @param lat
 * @param lng
 * @returns {number}
 */
export function deliveryFeeForPosition(lat, lng) {
    const messadineLimitLat = 35.7342041;
    const messadineLimitLng = 10.5880765;
    if (distanceFromGhostChefInKm(lat, lng) > 2.5 && lat >  messadineLimitLat && lng > messadineLimitLng) {
        return 3000;
    }

    return 2000;
}
