function twoSum(nums: number[], target: number): number[] {
    const cache = {};

    for (let i = 0; i < nums.length; i++) {
        const need = target - nums[i];

        if (cache[need] !== undefined) {
            return [cache[need], i];
        }
         
        cache[nums[i]] = i;
    }

    throw new Error('no match');
}
