export const normalize = (x, y) => {
    const length = Math.sqrt(x * x + y * y);
    return [x / length, y / length];
}