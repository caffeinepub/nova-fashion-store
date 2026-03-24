import Text "mo:core/Text";
import Map "mo:core/Map";
import List "mo:core/List";
import Nat "mo:core/Nat";
import Iter "mo:core/Iter";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Order "mo:core/Order";

actor {
  type ProductId = Nat;

  type Category = {
    #women;
    #men;
    #accessories;
    #shoes;
  };

  type Product = {
    id : ProductId;
    name : Text;
    category : Category;
    price : Nat;
    originalPrice : Nat;
    description : Text;
    isFeatured : Bool;
    isNew : Bool;
    tags : [Text];
  };

  type CartItem = {
    productId : ProductId;
    quantity : Nat;
  };

  type Cart = {
    items : [CartItem];
  };

  module Product {
    public func compare(a : Product, b : Product) : Order.Order {
      Nat.compare(a.id, b.id);
    };
  };

  // Store products map
  let products = Map.empty<ProductId, Product>();
  let carts = Map.empty<Principal, [CartItem]>();

  // Initialize products with seed data
  let seedProducts : [Product] = [
    {
      id = 1;
      name = "Classic Blue Denim Jacket";
      category = #women;
      price = 4900;
      originalPrice = 5900;
      description = "Timeless blue denim jacket with a relaxed fit. Perfect for layering.";
      isFeatured = true;
      isNew = false;
      tags = ["jacket", "denim", "women", "outerwear"];
    },
    {
      id = 2;
      name = "Leather Chelsea Boots";
      category = #women;
      price = 12900;
      originalPrice = 15900;
      description = "Premium brown leather chelsea boots with elastic side panels.";
      isFeatured = true;
      isNew = true;
      tags = ["boots", "leather", "shoes"];
    },
    {
      id = 3;
      name = "Slim Fit Men's Shirt";
      category = #men;
      price = 3500;
      originalPrice = 3900;
      description = "Versatile grey slim fit shirt, perfect for work or going out.";
      isFeatured = true;
      isNew = false;
      tags = ["men", "shirt", "slim fit"];
    },
    {
      id = 4;
      name = "Casual Knit Sweater";
      category = #men;
      price = 4200;
      originalPrice = 4900;
      description = "Textured blue knit sweater with a crew neck design.";
      isFeatured = false;
      isNew = true;
      tags = ["sweater", "men", "blue", "knitwear"];
    },
    {
      id = 5;
      name = "Silk Scarf";
      category = #accessories;
      price = 1800;
      originalPrice = 2300;
      description = "Elegance and comfort with this lightweight patterned silk scarf.";
      isFeatured = true;
      isNew = false;
      tags = ["scarf", "silk", "accessory"];
    },
    {
      id = 6;
      name = "Large Leather Tote";
      category = #accessories;
      price = 8200;
      originalPrice = 9900;
      description = "Spacious black leather tote bag, ideal for everyday use.";
      isFeatured = false;
      isNew = true;
      tags = ["bag", "tote", "leather"];
    },
    {
      id = 7;
      name = "White Sneakers";
      category = #shoes;
      price = 5900;
      originalPrice = 6900;
      description = "Classic, clean white sneakers with a comfortable rubber sole.";
      isFeatured = true;
      isNew = false;
      tags = ["sneakers", "shoes", "casual"];
    },
    {
      id = 8;
      name = "Men's Leather Belt";
      category = #accessories;
      price = 2400;
      originalPrice = 2900;
      description = "Genuine brown leather belt with silver buckle. Durable and stylish.";
      isFeatured = false;
      isNew = false;
      tags = ["belt", "leather", "men"];
    },
    {
      id = 9;
      name = "Wool Blend Coat";
      category = #women;
      price = 12900;
      originalPrice = 15900;
      description = "Sophisticated long camel wool blend coat with tie waist.";
      isFeatured = false;
      isNew = true;
      tags = ["coat", "wool", "women"];
    },
    {
      id = 10;
      name = "Linen Summer Dress";
      category = #women;
      price = 5800;
      originalPrice = 6900;
      description = "Lightweight white linen midi dress with short sleeves.";
      isFeatured = true;
      isNew = false;
      tags = ["dress", "linen", "summer"];
    },
    {
      id = 11;
      name = "Men's Chino Pants";
      category = #men;
      price = 3900;
      originalPrice = 4900;
      description = "Slim fit beige chino pants crafted from soft cotton.";
      isFeatured = false;
      isNew = true;
      tags = ["pants", "chino", "men"];
    },
    {
      id = 12;
      name = "Casual Loafers";
      category = #shoes;
      price = 6900;
      originalPrice = 7900;
      description = "Versatile brown suede casual loafers for everyday wear.";
      isFeatured = true;
      isNew = false;
      tags = ["loafers", "shoes", "casual"];
    },
  ];

  // Initialize actor state
  system func preupgrade() {};
  system func postupgrade() {
    let seedProducts = [
      {
        id = 1;
        name = "Classic Blue Denim Jacket";
        category = #women;
        price = 4900;
        originalPrice = 5900;
        description = "Timeless blue denim jacket with a relaxed fit. Perfect for layering.";
        isFeatured = true;
        isNew = false;
        tags = ["jacket", "denim", "women", "outerwear"];
      },
      {
        id = 2;
        name = "Leather Chelsea Boots";
        category = #women;
        price = 12900;
        originalPrice = 15900;
        description = "Premium brown leather chelsea boots with elastic side panels.";
        isFeatured = true;
        isNew = true;
        tags = ["boots", "leather", "shoes"];
      },
      {
        id = 3;
        name = "Slim Fit Men's Shirt";
        category = #men;
        price = 3500;
        originalPrice = 3900;
        description = "Versatile grey slim fit shirt, perfect for work or going out.";
        isFeatured = true;
        isNew = false;
        tags = ["men", "shirt", "slim fit"];
      },
      {
        id = 4;
        name = "Casual Knit Sweater";
        category = #men;
        price = 4200;
        originalPrice = 4900;
        description = "Textured blue knit sweater with a crew neck design.";
        isFeatured = false;
        isNew = true;
        tags = ["sweater", "men", "blue", "knitwear"];
      },
      {
        id = 5;
        name = "Silk Scarf";
        category = #accessories;
        price = 1800;
        originalPrice = 2300;
        description = "Elegance and comfort with this lightweight patterned silk scarf.";
        isFeatured = true;
        isNew = false;
        tags = ["scarf", "silk", "accessory"];
      },
      {
        id = 6;
        name = "Large Leather Tote";
        category = #accessories;
        price = 8200;
        originalPrice = 9900;
        description = "Spacious black leather tote bag, ideal for everyday use.";
        isFeatured = false;
        isNew = true;
        tags = ["bag", "tote", "leather"];
      },
      {
        id = 7;
        name = "White Sneakers";
        category = #shoes;
        price = 5900;
        originalPrice = 6900;
        description = "Classic, clean white sneakers with a comfortable rubber sole.";
        isFeatured = true;
        isNew = false;
        tags = ["sneakers", "shoes", "casual"];
      },
      {
        id = 8;
        name = "Men's Leather Belt";
        category = #accessories;
        price = 2400;
        originalPrice = 2900;
        description = "Genuine brown leather belt with silver buckle. Durable and stylish.";
        isFeatured = false;
        isNew = false;
        tags = ["belt", "leather", "men"];
      },
      {
        id = 9;
        name = "Wool Blend Coat";
        category = #women;
        price = 12900;
        originalPrice = 15900;
        description = "Sophisticated long camel wool blend coat with tie waist.";
        isFeatured = false;
        isNew = true;
        tags = ["coat", "wool", "women"];
      },
      {
        id = 10;
        name = "Linen Summer Dress";
        category = #women;
        price = 5800;
        originalPrice = 6900;
        description = "Lightweight white linen midi dress with short sleeves.";
        isFeatured = true;
        isNew = false;
        tags = ["dress", "linen", "summer"];
      },
      {
        id = 11;
        name = "Men's Chino Pants";
        category = #men;
        price = 3900;
        originalPrice = 4900;
        description = "Slim fit beige chino pants crafted from soft cotton.";
        isFeatured = false;
        isNew = true;
        tags = ["pants", "chino", "men"];
      },
      {
        id = 12;
        name = "Casual Loafers";
        category = #shoes;
        price = 6900;
        originalPrice = 7900;
        description = "Versatile brown suede casual loafers for everyday wear.";
        isFeatured = true;
        isNew = false;
        tags = ["loafers", "shoes", "casual"];
      },
    ];
    for (product in seedProducts.values()) {
      products.add(product.id, product);
    };
  };

  // GET ALL PRODUCTS

  // Get all products
  public query func getAllProducts() : async [Product] {
    products.values().toArray().sort();
  };

  // Get product by id
  public query func getProductById(productId : ProductId) : async Product {
    switch (products.get(productId)) {
      case (?product) { product };
      case (null) { Runtime.trap("Product not found") };
    };
  };

  // Get products by category
  public query func getProductsByCategory(category : Category) : async [Product] {
    products.values().toArray().filter(
      func(product) { product.category == category }
    ).sort();
  };

  // Get featured products
  public query func getFeaturedProducts() : async [Product] {
    products.values().toArray().filter(func(p) { p.isFeatured }).sort();
  };

  // Get new arrivals
  public query func getNewArrivals() : async [Product] {
    products.values().toArray().filter(func(p) { p.isNew }).sort();
  };

  // GET ALL CATEGORIES
  public query func getAllCategories() : async [Category] {
    [#women, #men, #accessories, #shoes];
  };

  // QUICK SEARCH
  public query func searchProducts(searchTerm : Text) : async [Product] {
    products.values().toArray().filter(
      func(product) {
        product.name.contains(#text(searchTerm)) or product.description.contains(#text(searchTerm));
      }
    ).sort();
  };

  // GET PRODUCTS BY TAG
  public query func getProductsByTag(tag : Text) : async [Product] {
    products.values().toArray().filter(
      func(p) {
        p.tags.any(func(t) { t == tag });
      }
    ).sort();
  };

  // CART MANAGEMENT

  // Add item to cart
  public shared ({ caller }) func addToCart(productId : ProductId, quantity : Nat) : async () {
    if (quantity == 0) { Runtime.trap("Quantity must be greater than 0") };
    ignore getProductById(productId);

    let existingCart = switch (carts.get(caller)) {
      case (null) { [] };
      case (?cart) { cart };
    };

    var cartItems : List.List<CartItem> = List.fromArray(existingCart);
    var found = false;
    for ((i, item) in cartItems.values().enumerate()) {
      if (item.productId == productId) {
        cartItems := List.fromArray(cartItems.values().toArray().enumerate().map(func((j, x)) { if (j == i) { { item with quantity = item.quantity + quantity } } else { x } }).toArray());
        found := true;
      };
    };

    if (not found) {
      cartItems.add({ productId; quantity });
    };

    carts.add(caller, cartItems.values().toArray());
  };

  // Remove item from cart
  public shared ({ caller }) func removeFromCart(productId : ProductId) : async () {
    switch (carts.get(caller)) {
      case (null) { Runtime.trap("Cart does not exist") };
      case (?cartItems) {
        let filteredCart = List.empty<CartItem>();
        for (item in cartItems.values()) {
          if (item.productId != productId) {
            filteredCart.add(item);
          };
        };
        carts.add(caller, filteredCart.values().toArray());
      };
    };
  };

  // Update quantity
  public shared ({ caller }) func updateQuantity(productId : ProductId, quantity : Nat) : async () {
    if (quantity == 0) { Runtime.trap("Quantity must be greater than 0") };
    switch (carts.get(caller)) {
      case (null) { Runtime.trap("Cart does not exist") };
      case (?cartItems) {
        let updatedCart = cartItems.map(
          func(item) {
            if (item.productId == productId) {
              {
                productId = item.productId;
                quantity;
              };
            } else {
              item;
            };
          }
        );
        carts.add(caller, updatedCart);
      };
    };
  };

  // Get cart
  public query ({ caller }) func getCart() : async Cart {
    let cartItems = switch (carts.get(caller)) {
      case (null) { [] };
      case (?cart) { cart };
    };
    {
      items = cartItems;
    };
  };

  // Clear cart
  public shared ({ caller }) func clearCart() : async () {
    carts.remove(caller);
  };
};
