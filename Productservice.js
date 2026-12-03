package com.example.product;

import org.springframework.stereotype.Service;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.concurrent.atomic.AtomicInteger;

@Service
public class ProductService {
    private final List<Product> products = new ArrayList<>();
    private final AtomicInteger idGenerator = new AtomicInteger(1);

    public List<Product> getAllProducts() {
        return products;
    }

    public Optional<Product> getProductById(Integer id) {
        return products.stream()
                .filter(product -> product.getId().equals(id))
                .findFirst();
    }

    public Product addProduct(Product product) {
        product.setId(idGenerator.getAndIncrement());
        products.add(product);
        return product;
    }

    public Product updateProduct(Integer id, Product product) {
        for (int i = 0; i < products.size(); i++) {
            if (products.get(i).getId().equals(id)) {
                product.setId(id);
                products.set(i, product);
                return product;
            }
        }
        return null;
    }

    public boolean deleteProduct(Integer id) {
        return products.removeIf(product -> product.getId().equals(id));
    }
}