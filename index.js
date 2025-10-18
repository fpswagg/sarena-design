let resetCBs = [];

class APIControl {
    constructor(uid) {
        this.uid = uid;
        this.methods = [];
        this.connected = false;
        this.reseted = !!uid;
    }

    async asyncSetup() {
        try {
            const response = await fetch(`/api/${this.uid}/setup`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
    
            const data = await response.text();
    
            return { message: data };
        } catch (error) {
            return null;
        }
    }

    setup() {
        this.methods.push(this.asyncSetup);
        return this;
    }
    
    async asyncConnect(password) {
        try {
            const response = await fetch(`/api/${this.uid}/connect/${password}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            return { message: 'Connected successfully' };
        } catch (error) {
            return null;
        }
    }

    connect(password) {
        this.methods.push(() => this.asyncConnect(password));
        return this;
    }
    
    async asyncGetWaState() {
        try {
            const response = await fetch(`/api/${this.uid}/wa-state`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
    
            const data = await response.json();
    
            return data;
        } catch (error) {
            return null;
        }
    }

    getWaState() {
        this.methods.push(this.asyncGetWaState);
        return this;
    }

    async asyncGetWaQrCode() {
        try {
            const response = await fetch(`/api/${this.uid}/wa-qr`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
    
            const data = await response.json();
    
            return data;
        } catch (error) {
            return null;
        }
    }

    getWaQrCode() {
        this.methods.push(this.asyncGetWaQrCode);
        return this;
    }

    async asyncGetImage(code) {
        try {
            const response = await fetch(`/api/${this.uid}/product-img/${code}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
    
            const data = await response.blob();
    
            return data;
        } catch (error) {
            return null;
        }
    }

    getImage(code) {
        this.methods.push(() => this.asyncGetImage(code));
        return this;
    }

    async asyncGetCategories() {
        try {
            const response = await fetch(`/api/${this.uid}/categories`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
    
            const data = await response.json();
    
            return data;
        } catch (error) {
            return null;
        }
    }

    getCategories() {
        this.methods.push(this.asyncGetCategories);
        return this;
    }

    async asyncGetCities() {
        try {
            const response = await fetch(`/api/${this.uid}/cities`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
    
            const data = await response.json();
    
            return data;
        } catch (error) {
            return null;
        }
    }

    getCities() {
        this.methods.push(this.asyncGetCities);
        return this;
    }

    async asyncGetProducts() {
        try {
            const response = await fetch(`/api/${this.uid}/products`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
    
            const data = await response.json();
    
            return data;
        } catch (error) {
            console.log(error);
            return null;
        }
    }

    getProducts() {
        this.methods.push(this.asyncGetProducts);
        return this;
    }

    async asyncGetProduct(id) {
        try {
            const response = await fetch(`/api/${this.uid}/products/${id}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
    
            const data = await response.json();
    
            return data;
        } catch (error) {
            return null;
        }
    }

    getProduct(id) {
        this.methods.push(() => this.asyncGetProduct(id));
        return this;
    }

    async asyncAddProduct(product) {
        try {
            const response = await fetch(`/api/${this.uid}/products`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(product)
            });
            
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
    
            const data = await response.json();
    
            return data;
        } catch (error) {
            return null;
        }
    }

    addProduct(product) {
        this.methods.push(() => this.asyncAddProduct(product));
        return this;
    }

    async asyncEditProduct(id, product) {
        try {
            const response = await fetch(`/api/${this.uid}/products/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(product)
            });
            
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
    
            const data = await response.json();
    
            return data;
        } catch (error) {
            return null;
        }
    }

    editProduct(id, product) {
        this.methods.push(() => this.asyncEditProduct(id, product));
        return this;
    }

    async asyncDeleteProduct(id) {
        try {
            const response = await fetch(`/api/${this.uid}/products/${id}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
    
            return { message: 'Product deleted successfully' };
        } catch (error) {
            return null;
        }
    }

    deleteProduct(id) {
        this.methods.push(() => this.asyncDeleteProduct(id));
        return this;
    }

    async asyncGetServiceProviders() {
        try {
            const response = await fetch(`/api/${this.uid}/serviceproviders`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
    
            const data = await response.json();
    
            return data;
        } catch (error) {
            return null;
        }
    }

    getServiceProviders() {
        this.methods.push(this.asyncGetServiceProviders);
        return this;
    }

    async asyncGetServiceProvider(id) {
        try {
            const response = await fetch(`/api/${this.uid}/serviceproviders/${id}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
    
            const data = await response.json();
    
            return data;
        } catch (error) {
            return null;
        }
    }

    getServiceProvider(id) {
        this.methods.push(() => this.asyncGetServiceProvider(id));
        return this;
    }

    async asyncAddServiceProvider(serviceProvider) {
        try {
            const response = await fetch(`/api/${this.uid}/serviceproviders`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({serviceProvider})
            });
            
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
    
            const data = await response.json();
    
            return data;
        } catch (error) {
            return null;
        }
    }

    addServiceProvider(serviceProvider) {
        this.methods.push(() => this.asyncAddServiceProvider(serviceProvider));
        return this;
    }

    async asyncEditServiceProvider(id, serviceProvider) {
        try {
            const response = await fetch(`/api/${this.uid}/serviceproviders/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({serviceProvider})
            });
            
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
    
            const data = await response.json();
    
            return data;
        } catch (error) {
            return null;
        }
    }

    editServiceProvider(id, serviceProvider) {
        this.methods.push(() => this.asyncEditServiceProvider(id, serviceProvider));
        return this;
    }

    async asyncDeleteServiceProvider(id) {
        try {
            const response = await fetch(`/api/${this.uid}/serviceproviders/${id}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
    
            return { message: 'Service provider deleted successfully' };
        } catch (error) {
            return null;
        }
    }

    deleteServiceProvider(id) {
        this.methods.push(() => this.asyncDeleteServiceProvider(id));
        return this;
    }

    async asyncGetProductSources() {
        try {
            const response = await fetch(`/api/${this.uid}/productsources`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
    
            const data = await response.json();
    
            return data;
        } catch (error) {
            return null;
        }
    }

    getProductSources() {
        this.methods.push(this.asyncGetProductSources);
        return this;
    }

    async asyncGetProductSource(id) {
        try {
            const response = await fetch(`/api/${this.uid}/productsources/${id}`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
    
            const data = await response.json();
    
            return data;
        } catch (error) {
            return null;
        }
    }

    getProductSource(id) {
        this.methods.push(() => this.asyncGetProductSource(id));
        return this;
    }

    async asyncAddProductSource(productSource) {
        try {
            const response = await fetch(`/api/${this.uid}/productsources`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({productSource})
            });
            
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
    
            const data = await response.json();
    
            return data;
        } catch (error) {
            return null;
        }
    }

    addProductSource(productSource) {
        this.methods.push(() => this.asyncAddProductSource(productSource));
        return this;
    }

    async asyncEditProductSource(id, productSource) {
        try {
            const response = await fetch(`/api/${this.uid}/productsources/${id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({productSource})
            });
            
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
    
            const data = await response.json();
    
            return data;
        } catch (error) {
            return null;
        }
    }

    editProductSource(id, productSource) {
        this.methods.push(() => this.asyncEditProductSource(id, productSource));
        return this;
    }

    async asyncDeleteProductSource(id) {
        try {
            const response = await fetch(`/api/${this.uid}/productsources/${id}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json'
                }
            });
            
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
    
            return { message: 'Product source deleted successfully' };
        } catch (error) {
            return null;
        }
    }

    deleteProductSource(id) {
        this.methods.push(() => this.asyncDeleteProductSource(id));
        return this;
    }

    async asyncUploadImage(files) {
        const formData = new FormData();
        for (const file of files) {
            formData.append('files', file);
        }

        try {
            const response = await fetch(`/api/${this.uid}/upload`, {
                method: 'POST',
                body: formData
            });

            if (!response.ok) {
                throw new Error('Network response was not ok');
            }

            const data = await response.json();
            return data;
        } catch (error) {
            return null;
        }
    }

    uploadImage(fileInput) {
        this.methods.push(() => this.asyncUploadImage(fileInput));
        return this;
    }

    async load() {
        let result = [];

        for (let method of this.methods)
            result = [...result, await method.bind(this)() ];

        this.methods = [];

        return result;
    }
}

const api = new APIControl("2sUDqvf16Mb4SAgLsp7Jc8sabXu2");

const { whatsapp, page, redirect, products, productSources, serviceProviders, 
    productExample, productSourceExample, serviceProviderExample } = document.querySelector("meta[name=backend-data]") ? JSON.parse(document.querySelector("meta[name=backend-data]").content) : {};

const loading_modal = document.querySelector("#loading-modal");

const wa_div = document.querySelector(".wa-div");
const editor_div = document.querySelector(".editor-div");

const products_div = document.querySelector(".products");
const product_sources_div = document.querySelector(".product-sources");
const service_providers_div = document.querySelector(".service-providers");

switch (page) {
    case "homepage":
        homePage();
        break;
    default:
        console.warn("Unknown page:", page);
}

[...document.getElementsByTagName("details")].forEach(detail => {
    detail.addEventListener("toggle", event => {
        if (event.target.open) {
            detail.scrollIntoView({ behavior: "smooth" });
            [...document.getElementsByTagName("details")].filter(d => d !== detail).forEach(d => d.open = false);
        }
    });
    detail.open = false;
});

function waitReset(cb) {
    cb(api.uid);
}

function etat(state) {
    switch (state) {
        case "not started":
            return "Non démarré";
        case "requesting qr":
            return "QR code demandé";
        case "ready":
            return "Prêt";
        case "terminated":
            return "Terminé";
        default:
            return "État inconnu";
    }
}

function setWhatsapp(wa) {
    if (!wa) return;

    wa_div.innerHTML = "";

    const state_element = document.createElement("p");
    state_element.className = "wa-state state-"+wa.state.toLowerCase().replace(/ /g, "-");
    state_element.innerText = `Etat de whatsapp : ${etat(wa.state)}`;
    wa_div.appendChild(state_element);

    if (wa.qr) {
        const qr_element = document.createElement("img");
        qr_element.className = "wa-qr";
        qr_element.src = wa.qr;
        wa_div.appendChild(qr_element);
    }
}

function setProducts(products) {
    if (!products) return;

    products_div.innerHTML = "";

    for (const product of products) {
        products_div.appendChild(productElement(product));
    }
}

function viewProduct(product) {
    editor_div.innerHTML = "";
    editor_div.className = "editor-div view";

    const productName = document.createElement("h2");
    productName.innerText = product.name;
    editor_div.appendChild(productName);

    const productPrice = document.createElement("p");
    productPrice.innerText = `Price: ${product.original_price}`;
    editor_div.appendChild(productPrice);

    const productCategories = document.createElement("p");
    productCategories.innerText = `Categories: ${product.categories.join(", ")}`;
    editor_div.appendChild(productCategories);

    const productStock = document.createElement("p");
    productStock.innerText = `Out of Stock: ${product.out_of_stock ? "Yes" : "No"}`;
    editor_div.appendChild(productStock);

    const productImages = document.createElement("div");
    productImages.className = "component-images";
    for (let imageCode of product.image_codes) {
        const imageElement = document.createElement("img");
        imageElement.src = `https://sarena.onrender.com/api/${api.uid}/product-img/${imageCode}`;
        productImages.appendChild(imageElement);
    }
    editor_div.appendChild(productImages);
}

function editProduct(product) {
    editor_div.innerHTML = "";
    editor_div.className = "editor-div edit";

    // Create and append product name input
    const productNameDiv = document.createElement("div");
    const productNameLabel = document.createElement("label");
    productNameLabel.innerText = "Product Name:";
    productNameDiv.appendChild(productNameLabel);
    const productName = document.createElement("input");
    productName.type = "text";
    productName.value = product.name;
    productNameDiv.appendChild(productName);
    editor_div.appendChild(productNameDiv);

    // Create and append product price input
    const productPriceDiv = document.createElement("div");
    const productPriceLabel = document.createElement("label");
    productPriceLabel.innerText = "Product Price:";
    productPriceDiv.appendChild(productPriceLabel);
    const productPrice = document.createElement("input");
    productPrice.type = "number";
    productPrice.value = product.original_price;
    productPriceDiv.appendChild(productPrice);
    editor_div.appendChild(productPriceDiv);

    // Create and append product categories input
    const productCategoriesDiv = document.createElement("div");
    const productCategoriesLabel = document.createElement("label");
    productCategoriesLabel.innerText = "Product Categories (comma separated):";
    productCategoriesDiv.appendChild(productCategoriesLabel);
    const productCategories = document.createElement("input");
    productCategories.type = "text";
    productCategories.value = product.categories.join(", ");
    productCategoriesDiv.appendChild(productCategories);
    editor_div.appendChild(productCategoriesDiv);

    // Create and append out of stock checkbox
    const productStockDiv = document.createElement("div");
    const productStockLabel = document.createElement("label");
    productStockLabel.innerText = "Out of Stock:";
    productStockDiv.appendChild(productStockLabel);
    const productStock = document.createElement("input");
    productStock.type = "checkbox";
    productStock.checked = product.out_of_stock;
    productStockDiv.appendChild(productStock);
    editor_div.appendChild(productStockDiv);

    // Create and append product images
    const productImagesDiv = document.createElement("div");
    const productImagesLabel = document.createElement("label");
    productImagesLabel.innerText = "Product Images:";
    productImagesDiv.appendChild(productImagesLabel);
    const productImages = document.createElement("div");
    productImages.className = "product-images";
    for (let imageCode of product.image_codes) {
        const imageElement = document.createElement("img");
        imageElement.src = `https://sarena.onrender.com/api/${api.uid}/product-img/${imageCode}`;
        productImages.appendChild(imageElement);
    }
    productImagesDiv.appendChild(productImages);
    editor_div.appendChild(productImagesDiv);

    // Create and append save button
    const saveButton = document.createElement("button");

    saveButton.addEventListener("click", ()=>load(async () => {
        // const images = await getImages({ count: 3, post: true });

        // if (!images) {
        //     alert("Erreur lors de l'ajout des images");
        //     return;
        // }

        const product = {
            name: productName.value,
            original_price: productPrice.value,
            categories: productCategories.value.split(","),
            out_of_stock: productStock.checked,
            // image_codes: images.map(image => image.code)
        };

        await api.asyncEditProduct(product.id, { product, images: [] });
        editor_div.innerHTML = "";
    }));
}

function setProductSources(productSources) {
    if (!productSources) return;

    product_sources_div.innerHTML = "";

    for (const productSource of productSources) {
        product_sources_div.appendChild(productSourceElement(productSource));
    }
}

function setServiceProviders(serviceProviders) {
    if (!serviceProviders) return;

    service_providers_div.innerHTML = "";

    for (const serviceProvider of serviceProviders) {
        service_providers_div.appendChild(serviceProviderElement(serviceProvider));
    }
}

async function homePage() {
    setWhatsapp(whatsapp);
    waitReset(()=>setProducts(products));
    setProductSources(productSources);
    setServiceProviders(serviceProviders);

    document.querySelector(".product-add").addEventListener("click", () => load(async () => {
        const images = await getImages({ post: true });

        if (!images) {
            alert("Erreur lors de l'ajout des images");
            return;
        }

        return api.asyncAddProduct({product: productExample, images});
    }));
    document.querySelector(".product-source-add").addEventListener("click", () => load(api.asyncAddProductSource(productSourceExample)));
    document.querySelector(".service-provider-add").addEventListener("click", () => load(api.asyncAddServiceProvider(serviceProviderExample)));
}

function productElement(product) {
    const productDiv = document.createElement("div");
    productDiv.className = "product component";

    const productName = document.createElement("h2");
    productName.className = "component-name";
    productName.innerText = product.name||"Sans Nom";
    productDiv.appendChild(productName);
    
    const productDetailsDiv = document.createElement("div");
    productDetailsDiv.className = "component-details";
    
    const productMethodsDiv = document.createElement("div");
    productMethodsDiv.className = "component-methods";

    const openButton = document.createElement("button");
    openButton.className = "component-view";
    openButton.innerText = "Ouvrir";
    openButton.addEventListener("click", () => viewProduct(product));
    productMethodsDiv.appendChild(openButton);

    const editButton = document.createElement("button");
    editButton.className = "component-edit";
    editButton.innerText = "Modifier";
    editButton.addEventListener("click", () => editProduct(product));
    productMethodsDiv.appendChild(editButton);

    const deleteButton = document.createElement("button");
    deleteButton.className = "component-delete";
    deleteButton.innerText = "Supprimer";
    deleteButton.addEventListener("click", () => load(api.asyncDeleteProduct(product.id)));
    productMethodsDiv.appendChild(deleteButton);

    productDetailsDiv.appendChild(productMethodsDiv);

    const imageElement = document.createElement("img");
    imageElement.className = "component-image";
    if (((product.image_codes[0]??false)||true) && api.uid)
        imageElement.src = `https://sarena.onrender.com/api/${api.uid}/product-img/${product.image_codes[0]}`;
    else
        imageElement.alt = "Image Invalid";
    productDetailsDiv.appendChild(imageElement);
    
    productDiv.appendChild(productDetailsDiv);

    const productMeta = document.createElement("meta");
    productMeta.name = "component-data";
    productMeta.content = JSON.stringify(product);
    productDiv.appendChild(productMeta);

    return productDiv;
}

function productSourceElement(productSource) {
    const productSourceDiv = document.createElement("div");
    productSourceDiv.className = "product-source component";

    const productSourceName = document.createElement("h2");
    productSourceName.className = "component-name";
    productSourceName.innerText = productSource.name;
    productSourceDiv.appendChild(productSourceName);
    
    const productSourceDetailsDiv = document.createElement("div");
    productSourceDetailsDiv.className = "component-details";

    const openButton = document.createElement("button");
    openButton.className = "component-view";
    openButton.innerText = "Ouvrir";
    productSourceDetailsDiv.appendChild(openButton);

    const editButton = document.createElement("button");
    editButton.className = "component-edit";
    editButton.innerText = "Modifier";
    productSourceDetailsDiv.appendChild(editButton);

    const deleteButton = document.createElement("button");
    deleteButton.className = "component-delete";
    deleteButton.innerText = "Supprimer";
    deleteButton.addEventListener("click", () => load(api.asyncDeleteProductSource(productSource.id)));
    productSourceDetailsDiv.appendChild(deleteButton);

    productSourceDiv.appendChild(productSourceDetailsDiv);

    const productSourceMeta = document.createElement("meta");
    productSourceMeta.name = "component-data";
    productSourceMeta.content = JSON.stringify(productSource);
    productSourceDiv.appendChild(productSourceMeta);

    return productSourceDiv;
}

function serviceProviderElement(serviceProvider) {
    const serviceProviderDiv = document.createElement("div");
    serviceProviderDiv.className = "service-provider component";

    const serviceProviderName = document.createElement("h2");
    serviceProviderName.className = "component-name";
    serviceProviderName.innerText = serviceProvider.name;
    serviceProviderDiv.appendChild(serviceProviderName);

    const serviceProviderDetailsDiv = document.createElement("div");
    serviceProviderDetailsDiv.className = "component-details";

    const openButton = document.createElement("button");
    openButton.className = "component-view";
    openButton.innerText = "Ouvrir";
    serviceProviderDetailsDiv.appendChild(openButton);

    const editButton = document.createElement("button");
    editButton.className = "component-edit";
    editButton.innerText = "Modifier";
    serviceProviderDetailsDiv.appendChild(editButton);

    const deleteButton = document.createElement("button");
    deleteButton.className = "component-delete";
    deleteButton.innerText = "Supprimer";
    deleteButton.addEventListener("click", () => load(api.asyncDeleteServiceProvider(serviceProvider.id)));
    serviceProviderDetailsDiv.appendChild(deleteButton);

    serviceProviderDiv.appendChild(serviceProviderDetailsDiv);

    const serviceProviderMeta = document.createElement("meta");
    serviceProviderMeta.name = "component-data";
    serviceProviderMeta.content = JSON.stringify(serviceProvider);
    serviceProviderDiv.appendChild(serviceProviderMeta);

    return serviceProviderDiv;
}

function getImages(options = {}, cb) {
    const { count, post } = { count: 1, ...options };

    async function func() {
        let images = [];

        for (let i = 0; i < count; i++) {
            const input = document.createElement("input");
            input.type = "file";
            input.accept = "image/*";
            input.style.display = "none";

            document.body.appendChild(input);
            input.click();

            await new Promise((resolve, reject) => {
                input.addEventListener("change", () => {
                    if (input.files.length > 0) {
                        images.push(input.files[0]);
                        resolve();
                    } else
                        reject();
                });
            })

            document.body.removeChild(input);
        }

        return post?(await api.asyncUploadImage(images))?.result:images;
    }

    if (cb) {
        func().then(images => cb(images)).catch(error => cb(null, error));

        return;
    } else {
        return func();
    }
}

function load(promiseORasync) {
    loading_modal.hidden = false;

    if (promiseORasync instanceof Promise) {
        return promiseORasync.then(()=>loading_modal.hidden=true);
    } else {
        return promiseORasync().then(()=>loading_modal.hidden=true);
    }
}
