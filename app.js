//   konversi ke rupiah 
const rupiah = (number) => {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
    }).format(number);
};
  
document.addEventListener('alpine:init', () => {
    Alpine.data('product', () => ({
        items: [
            {
                id: 1,
                name: 'CODESIX - Black Protocol',
                img: 'new_1.jpeg',
                price: 119000
            },
            {
                id: 2,
                name: 'CODESIX - White Signal',
                img: 'new_2.jpeg',
                price: 119000
            },
            {
                id: 3,
                name: 'CODESIX - Beige System',
                img: 'new_3.jpg',
                price: 119000
            },
            {
                id: 4,
                name: 'CODESIX - Brown Sequence',
                img: 'new_4.jpg',
                price: 119000
            }
        ]
    }));

    Alpine.store('bag',{
        items: [], 
        total: 0,
        quantity: 0,
        add(newItem) {
            // cek apakah ada barang yang sama di bag
            const bagItem = this.items.find(
            (item) => item.id === newItem.id && item.size === newItem.selectedSize
            );

            // jika belum ada / bag masih kosong
            if(!bagItem) {
                this.items.push({
                ...newItem,
                size: newItem.selectedSize,
                quantity: 1,
                total: newItem.price
                });
                this.quantity++;
                this.total += newItem.price;
            } else {
                // jika baarang sudah ada, cek apakah beda atau sama dengan yang ada di bag
                this.items = this.items.map((item) => {
                    // jika barangnya beda
                    if(item.id !== newItem.id || item.size !== newItem.selectedSize) {
                        return item;
                    } else {
                        // jika barang sudah ada, tambah quantity dan totalnya
                        item.quantity++;
                        item.total = item.price * item.quantity;
                        this.quantity++;
                        this.total += item.price;
                        return item;
                    }
                });
            }
        },
            remove(id, size) {
            const bagItem = this.items.find(
                (item) => item.id === id && item.size === size
            );

            if (bagItem.quantity > 1) {
                this.items = this.items.map((item) => {
                    if (item.id !== id || item.size !== size) {
                        return item;
                    } else {
                        item.quantity--;
                        item.total = item.price * item.quantity;
                        this.quantity--;
                        this.total -= item.price;
                        return item;
                    }
                });
            } else {
                this.items = this.items.filter(
                    (item) => item.id !== id || item.size !== size
                );
                this.quantity--;
                this.total -= bagItem.price;
            }
        }
    });
});

// form validation 
const checkoutButton = document.querySelector('.checkout-button');
checkoutButton.disabled = true;

const form = document.querySelector('#checkoutForm');

form.addEventListener('keyup', function(){
 for(let i = 0; i < form.elements.length; i++) {
    if(form.elements[i].value.length !== 0){
        checkoutButton.classList.remove('disabled');
        checkoutButton.classList.add('disabled');
    } else {
        return false;
    }
 }
 checkoutButton.disabled = false
 checkoutButton.classList.remove('disabled');
});

// kirim data ketika tombol checkout diklik
checkoutButton.addEventListener('click', function (e) {
    e.preventDefault();
    const formData = new FormData (form);
    const data = new URLSearchParams(formData);
    const objData = Object.fromEntries(data);
    const massage = formatMassage(objData);
    window.open('https://wa.me/6289608681338?text=' + encodeURIComponent(massage));
});

// format pesan Whatsapp
const formatMassage = (obj) => {
    return `
Data Customer
Nama: ${obj.name}
Email: ${obj.email}
No HP: ${obj.phone}

Data Pesanan:
${JSON.parse(obj.items).map((item) =>
    `${item.name} - Size ${item.size} (${item.quantity} x ${rupiah(item.price)}) = ${rupiah(item.total)}`
).join('\n')}

TOTAL: ${rupiah(obj.total)}

Terima kasih.
`;
};

// validasi kontak 
function sendToWhatsApp() {
    
    const name = document.querySelector('input[placeholder="Nama"]').value.trim();
    const email = document.querySelector('input[placeholder="Email"]').value.trim();
    const phone = document.querySelector('input[placeholder="No HP"]').value.trim();

    if (!name || !email || !phone) {
        alert("Harap isi semua field: Nama, Email, dan No HP sebelum mengirim.");
        return; 
    }

    const nomorWa = "6289608681338";
    const pesan = `Pertanyaan, Kritik dan Saran%0A%0ANama: ${name}%0AEmail: ${email}%0ANo HP: ${phone}%0A%0APesan: `;

    const url = `https://wa.me/${nomorWa}?text=${pesan}`;
    window.open(url, "_blank");
}

