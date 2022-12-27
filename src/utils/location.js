/**
 *
 * @param point   {array}
 * @param polygon {array}
 * @param start   {int}
 * @param end     {int}
 *
 * @returns {boolean}
 */
function pointInPolygonFlat(point, polygon, start = 0, end = polygon.length) {
    let x = point[0];
    let y = point[1];
    let inside = false;
    let len = (end - start) / 2;

    for (let i = 0, j = len - 1; i < len; j = i++) {
        let xi = polygon[start + i * 2 + 0];
        let yi = polygon[start + i * 2 + 1];
        let xj = polygon[start + j * 2 + 0];
        let yj = polygon[start + j * 2 + 1];

        let intersect = ((yi > y) !== (yj > y))
            && (x < (xj - xi) * (y - yi) / (yj - yi) + xi);

        if (intersect) {
            inside = !inside;
        }
    }
    return inside;
}

/**
 *
 * @param point   {array}
 * @param polygon {array}
 * @param start   {int}
 * @param end     {int}
 *
 * @returns {boolean}
 */
function pointInPolygonNested(point, polygon, start = 0, end = polygon.length) {
    let x = point[0], y = point[1];
    let inside = false;
    let len = end - start;
    for (let i = 0, j = len - 1; i < len; j = i++) {
        let xi = polygon[i + start][0], yi = polygon[i + start][1];
        let xj = polygon[j + start][0], yj = polygon[j + start][1];
        let intersect = ((yi > y) !== (yj > y))
            && (x < (xj - xi) * (y - yi) / (yj - yi) + xi);
        if (intersect) {
            inside = !inside;
        }
    }
    return inside;
}

/**
 *
 * @param point   {array}
 * @param polygon {array}
 * @param start   {int}
 * @param end     {int}
 *
 * @returns {boolean}
 */
export function pointInPolygon(point, polygon, start, end) {
    if (polygon.length > 0 && Array.isArray(polygon[0])) {
        return pointInPolygonNested(point, polygon, start, end);
    }
    return pointInPolygonFlat(point, polygon, start, end);
}

/**
 *
 * @param point   {array}
 * @param polygon {array}
 * @param start   {int}
 * @param end     {int}
 *
 * @returns {boolean}
 */
export function pointNotInPolygon(point, polygon, start, end) {
    return ! pointInPolygon(point, polygon, start, end);
}

/**
 * @param polygon {array}
 *
 * @returns {array}
 */
export function arrayPolygonToObjects(polygon) {
    return polygon.map(coordinates => ({ lat: coordinates[0], lng: coordinates[1] }));
}

/**
 *
 * @param deg
 * @returns {number}
 */
export function deg2rad(deg) {
    return deg * (Math.PI / 180)
}
