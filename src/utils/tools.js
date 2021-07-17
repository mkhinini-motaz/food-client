import React from 'react';
import {LOCAL, LOCAL_CURRENCY} from '../constants';
import {defaultLang, translate} from '../i18n';

/**
 * @param {int} amount
 * @param {string} selectedLang
 *
 * @returns {string}
 */
export function formatMoneyDisplay(amount, selectedLang = defaultLang.code, selectedLangWriteFrom = defaultLang.writeFrom) {
    let formatter = new Intl.NumberFormat(LOCAL, {
        style: 'currency',
        currency: LOCAL_CURRENCY,
    });

    if (selectedLangWriteFrom === 'right') {
        return (
            <span className="d-flex flex-row-reverse">
                <span>
                    {formatter.format(amount / 1000).replace(LOCAL_CURRENCY, '')}
                </span>
                <span>
                    {translate(LOCAL_CURRENCY, selectedLang, true)}
                </span>
            </span>
        )
    }

    return (
        <span>
            {formatter.format(amount / 1000).replace(LOCAL_CURRENCY, '') + ' ' + translate(LOCAL_CURRENCY, selectedLang, true)}
        </span>
    );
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
 * Formats a timestamp to be shown in the following format ('d.m.y') in client timezone
 *
 * @param timestamp {int}
 *
 * @returns {string} formatted date
 */
export function formatDate (timestamp) {
    const date = (new Date(timestamp * 1000));
    const day = date.getDate().toString().length > 1 ? date.getDate() : '0' + date.getDate();
    let month = date.getMonth() + 1;
    month = month.toString().length > 1 ? month : '0' + month;

    return day + '/' + month + '/' + date.getFullYear().toString();
}

/**
 * Formats a timestamp to be shown in the following format ('H\hi') in client timezone
 *
 * @param timestamp {int}
 *
 * @returns {string} formatted date
 */
export function formatTime (timestamp) {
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
export function formatDateTime (timestamp)
{
    return formatDate(timestamp) + ' ' + formatTime(timestamp);
}

/**
 *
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
