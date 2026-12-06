/**
 * Definition for singly-linked list.
 * class ListNode {
 *     val: number
 *     next: ListNode | null
 *     constructor(val?: number, next?: ListNode | null) {
 *         this.val = (val===undefined ? 0 : val)
 *         this.next = (next===undefined ? null : next)
 *     }
 * }

         i
 1234 -> 4,3,2,1
  766 -> 6,6,7
         j
 */

function addTwoNumbers(l1: ListNode | null, l2: ListNode | null): ListNode | null {
    // create a carry with default 0
    let carry = 0;

    // initialize result as empty array
    const result: ListNode = new ListNode();
    let resultPtr = result;

    // create l1 and l2 pointer to prevent side effect
    let l1Ptr = l1;
    let l2Ptr = l2;

    // while any of the list still have not been fully traversed, do
    while (l1Ptr || l2Ptr || carry) {
        // get the digit of i and j (be aware of out of index problem)
        // add up the digits
        const sum = (l1Ptr?.val ?? 0) + (l2Ptr?.val ?? 0) + carry;

        // set 1 if the sum is greater than 10
        let lastDigit: number;
        if (sum >= 10) {
            lastDigit = sum - 10;
            carry = 1;
        } else {
            lastDigit = sum;
            carry = 0;
        }

        // push the digit to the result array
        resultPtr.next = new ListNode(lastDigit);
        resultPtr = resultPtr.next;

        // increase i and j
        l1Ptr = l1Ptr?.next ?? null;
        l2Ptr = l2Ptr?.next ?? null;
    }

    // return the result
    return result.next;
};
