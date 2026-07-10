package com.sharenest.platform.config;

import com.sharenest.platform.entity.*;
import com.sharenest.platform.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner seedData(
        UserRepository userRepo,
        CategoryRepository categoryRepo,
        ItemRepository itemRepo,
        PasswordEncoder encoder
    ) {
        return args -> {
            if (categoryRepo.findByName("Books").isEmpty()) {
                categoryRepo.save(new Category("Books", "Textbooks, reference books, novels"));
            }
            if (categoryRepo.findByName("Notes & Study Material").isEmpty()) {
                categoryRepo.save(new Category("Notes & Study Material", "Handwritten notes, printed guides, previous year papers"));
            }
            if (categoryRepo.findByName("Electronics").isEmpty()) {
                categoryRepo.save(new Category("Electronics", "Calculators, adapters, USB drives, earphones"));
            }
            if (categoryRepo.findByName("Lab Equipment").isEmpty()) {
                categoryRepo.save(new Category("Lab Equipment", "Scientific tools, measuring instruments"));
            }
            if (categoryRepo.findByName("Stationery").isEmpty()) {
                categoryRepo.save(new Category("Stationery", "Pens, rulers, geometry boxes"));
            }
            if (categoryRepo.findByName("Sports & Recreation").isEmpty()) {
                categoryRepo.save(new Category("Sports & Recreation", "Sports equipment, indoor games"));
            }

            User admin = userRepo.findByEmailIgnoreCase("admin@sharenest.com").orElseGet(() -> {
                User newAdmin = new User();
                newAdmin.setFullName("Admin User");
                newAdmin.setEmail("admin@sharenest.com");
                newAdmin.setPassword(encoder.encode("admin123"));
                newAdmin.setPhone("+91 99000 00001");
                newAdmin.setAddress("Admin Block, University Campus");
                newAdmin.setRole(Role.ADMIN);
                return userRepo.save(newAdmin);
            });

            User alice = userRepo.findByEmailIgnoreCase("alice@university.edu").orElseGet(() -> {
                User newAlice = new User();
                newAlice.setFullName("Alice Johnson");
                newAlice.setEmail("alice@university.edu");
                newAlice.setPassword(encoder.encode("student123"));
                newAlice.setPhone("+91 99000 00002");
                newAlice.setAddress("Hostel Block A, Room 101");
                newAlice.setRole(Role.USER);
                return userRepo.save(newAlice);
            });

            User bob = userRepo.findByEmailIgnoreCase("bob@university.edu").orElseGet(() -> {
                User newBob = new User();
                newBob.setFullName("Bob Smith");
                newBob.setEmail("bob@university.edu");
                newBob.setPassword(encoder.encode("student123"));
                newBob.setPhone("+91 99000 00003");
                newBob.setAddress("Hostel Block B, Room 205");
                newBob.setRole(Role.USER);
                return userRepo.save(newBob);
            });

            User priya = userRepo.findByEmailIgnoreCase("priya@university.edu").orElseGet(() -> {
                User newPriya = new User();
                newPriya.setFullName("Priya Sharma");
                newPriya.setEmail("priya@university.edu");
                newPriya.setPassword(encoder.encode("student123"));
                newPriya.setPhone("+91 99000 00004");
                newPriya.setAddress("Hostel Block C, Room 302");
                newPriya.setRole(Role.USER);
                return userRepo.save(newPriya);
            });

            Category books = categoryRepo.findByName("Books").orElseThrow();
            Category electronics = categoryRepo.findByName("Electronics").orElseThrow();
            Category notes = categoryRepo.findByName("Notes & Study Material").orElseThrow();

            if (itemRepo.count() == 0) {
                Item item1 = new Item();
                item1.setTitle("Advanced Mathematics – R.D. Sharma (Vol. 1 & 2)");
                item1.setDescription("Complete set of RD Sharma for Class 12. Both volumes in excellent condition. Perfect for JEE/Board preparation.");
                item1.setLocation("Library Block, Room 14");
                item1.setPrice(new BigDecimal("0.00"));
                item1.setStatus(ItemStatus.AVAILABLE);
                item1.setApprovalStatus(ResourceApprovalStatus.APPROVED);
                item1.setCategory(books);
                item1.setOwner(alice);
                itemRepo.save(item1);

                Item item2 = new Item();
                item2.setTitle("Casio fx-991ES Scientific Calculator");
                item2.setDescription("Working scientific calculator with all functions. Perfect for engineering exams. Comes with case.");
                item2.setLocation("Engineering Block, Lab 3");
                item2.setPrice(new BigDecimal("0.00"));
                item2.setStatus(ItemStatus.AVAILABLE);
                item2.setApprovalStatus(ResourceApprovalStatus.APPROVED);
                item2.setCategory(electronics);
                item2.setOwner(bob);
                itemRepo.save(item2);

                Item item3 = new Item();
                item3.setTitle("Data Structures & Algorithms – Complete Notes");
                item3.setDescription("Comprehensive handwritten notes covering arrays, linked lists, trees, graphs, sorting. Very neatly written.");
                item3.setLocation("CS Department, Block D");
                item3.setPrice(new BigDecimal("0.00"));
                item3.setStatus(ItemStatus.AVAILABLE);
                item3.setApprovalStatus(ResourceApprovalStatus.APPROVED);
                item3.setCategory(notes);
                item3.setOwner(priya);
                itemRepo.save(item3);

                Item item4 = new Item();
                item4.setTitle("Operating Systems by Galvin – 9th Edition");
                item4.setDescription("Classic OS textbook. Minimal writing inside. Great condition. All chapters intact.");
                item4.setLocation("Hostel Block B, Room 205");
                item4.setPrice(new BigDecimal("50.00"));
                item4.setStatus(ItemStatus.AVAILABLE);
                item4.setApprovalStatus(ResourceApprovalStatus.APPROVED);
                item4.setCategory(books);
                item4.setOwner(bob);
                itemRepo.save(item4);

                Item item5 = new Item();
                item5.setTitle("USB Charging Hub (4-port)");
                item5.setDescription("4-port USB 3.0 hub. All ports working. Ideal for dorm room use. Cable included.");
                item5.setLocation("Hostel Block A, Room 101");
                item5.setPrice(new BigDecimal("0.00"));
                item5.setStatus(ItemStatus.AVAILABLE);
                item5.setApprovalStatus(ResourceApprovalStatus.APPROVED);
                item5.setCategory(electronics);
                item5.setOwner(alice);
                itemRepo.save(item5);

                Item item6 = new Item();
                item6.setTitle("DBMS Previous Year Papers – 5 Years");
                item6.setDescription("Printed PYQs for Database Management Systems. 2019-2023. With handwritten solutions for key questions.");
                item6.setLocation("Library Block, Study Hall");
                item6.setPrice(new BigDecimal("0.00"));
                item6.setStatus(ItemStatus.AVAILABLE);
                item6.setApprovalStatus(ResourceApprovalStatus.APPROVED);
                item6.setCategory(notes);
                item6.setOwner(priya);
                itemRepo.save(item6);
            }

            System.out.println("\n========================================");
            System.out.println("  ShareNest – Sample data ensured! ✓");
            System.out.println("  Admin:  admin@sharenest.com / admin123");
            System.out.println("  Users:  alice@university.edu / student123");
            System.out.println("         bob@university.edu   / student123");
            System.out.println("         priya@university.edu / student123");
            System.out.println("========================================\n");
        };
    }
}
