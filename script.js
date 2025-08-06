class node{
    constructor(value){
        this.val=value;
        this.next=null
    }
    
}

class linkedlist{
    constructor(){
        this.head=null;
        this.tail=null;
        this.size=0;
    }

    append(val){
        const newNode = new node(val);
        if(this.size===0){
            this.head=newNode;
            this.tail=newNode;
        } else {
            this.tail.next=newNode;
            this.tail=newNode;
        }
        this.size++
    }

    prepend(val){
        const newNode = new node(val);
        if(this.size===0){
            this.head=newNode;
            this.tail=newNode;
        } else {
            newNode.next=this.head;
            this.head=newNode;
        }
        this.size++
    }

    getSize(){
        return this.size
    }

    getHead(){
        return this.head.val
    }

    getTail(){
        return this.tail.val
    }

    at(index){
        let result=this.head;
        if(index===0) return this.head.val;
        if(index===this.size-1) return this.tail.val;
        if(index>this.size-1) return null;

        for(let i=0;i<=index;i++){
            if(i===index){
                return result.val
            } else{
                result=result.next
            }
        }
    }

    pop() {
        if (this.size === 0) return null;      

        let removedNode;

        if (this.size === 1) {
            removedNode = this.head;
            this.head = null;
            this.tail = null;
        } 
        else {
            let current = this.head;
            while (current.next !== this.tail) {  
            current = current.next;
            }

            removedNode = this.tail;
            current.next = null;
            this.tail = current;
        }

        this.size--;
        return removedNode.val; 
    }

    contains(val) {
        let current = this.head;
        while (current) {
            if (current.val === val) {
                return true;
            }
            current = current.next;
        }
        return false;
}


    find(val) {
        let current = this.head;
        let index = 0;

        while (current) {
            if (current.val === val) {
                return index;
            }
            current = current.next;
            index++;
        }

        return null;
    }


    toString(){
        let current=this.head
        let string='';
        while (current) {
            string += `( ${current.val} ) -> `;
            current = current.next;
        }

        string += 'null';
        return string;
    }

    insertAt(val,index){
        const newNode = new node(val)
        let current=this.head;
        if(index>this.size|| index<0){
            console.log('Index out of Bounds')
            return;
        }
        else if(index===0){
            this.prepend(val)
            return;
        } else if(index===this.size){
            this.append(val)
            return;
        }

        for(let i=1;i<index;i++){
            current=current.next;

        }
        newNode.next=current.next;
        current.next=newNode;
        this.size++;
    }

    removeAt(index){
        let current=this.head;
        if(index>this.size-1 || index<0){
            console.log('Index out of Bounds')
            return null;
        }
        else if(index===0){
            this.head=this.head.next;
            this.size--
            return null;
        } 

        for(let i=1;i<index;i++){
            current=current.next;

        }
        current.next=current.next.next;
        if(index===this.size-1){
            this.tail=current
        }
        this.size--
    }

}
// example uses class syntax - adjust as necessary
const list = new linkedlist();

list.append("dog");
list.append("cat");
list.append("parrot");
list.append("hamster");
list.append("snake");
list.append("turtle");

console.log(list.toString());
let ll=new linkedlist()
ll.append(5); //5
console.log(ll.getSize())
ll.prepend(2); //2,5
console.log(ll.getSize())
ll.append(6); //2,5,6
console.log(ll.getSize())
ll.append(7) //2,5,6,7
console.log(ll.getSize())
ll.prepend(3) //3,2,5,6,7
console.log(ll.getSize())
ll.insertAt(4,4) // 3,2,5,6,4,7
console.log(ll.getSize())
ll.removeAt(5) // 3,2,5,6,4
console.log(ll.getTail())
console.log(ll.toString())