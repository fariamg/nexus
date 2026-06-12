// QUESTION 3 - Merge between

class ListNode {
  val: number;
  next: ListNode | null;
  constructor(val: number = 0, next: ListNode | null = null) {
    this.val = val;
    this.next = next;
  }
}

function mergeBetween(
  list1: ListNode,
  a: number,
  b: number,
  list2: ListNode | null,
): ListNode {
  let before = list1;
  for (let i = 0; i < a - 1; i++) before = before.next!; // stop at node a-1

  let after = before;
  for (let i = 0; i < b - a + 2; i++) after = after.next!; //node after the cut (b+1), may be nul

  if (list2 === null) {
    before.next = after; // empty list2: link before straight to after
  } else {
    before.next = list2;
    let tail = list2;
    while (tail.next !== null) tail = tail.next; // walk to list2's last node
    tail.next = after; // after may be null -> becomes the new end
  }

  return list1;
}

function fromArray(arr: number[]): ListNode {
  const dummy = new ListNode();
  let cur = dummy;
  for (const v of arr) {
    cur.next = new ListNode(v);
    cur = cur.next;
  }
  return dummy.next!;
}

function toArray(head: ListNode | null): number[] {
  const out: number[] = [];
  for (let cur = head; cur !== null; cur = cur.next) out.push(cur.val);
  return out;
}

const list1 = fromArray([10, 1, 13, 6, 9, 5]);
const list2 = fromArray([1000000, 1000001, 1000002]);
console.log(toArray(mergeBetween(list1, 3, 4, list2)));