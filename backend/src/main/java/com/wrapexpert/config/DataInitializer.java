package com.wrapexpert.config;

import com.wrapexpert.entity.*;
import com.wrapexpert.repository.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;

@Component
public class DataInitializer implements CommandLineRunner {

    private final AdminUserRepository adminUserRepository;
    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;
    private final CompanySettingsRepository settingsRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.admin.default-username:admin}")
    private String defaultAdminUser;

    @Value("${app.admin.default-password:Admin@WrapExpert2026}")
    private String defaultAdminPassword;

    @Value("${app.admin.default-email:vsexpertmanufacturers@gmail.com}")
    private String defaultAdminEmail;

    @Value("${app.owner.default-photo-url:/owner-portrait.jpg}")
    private String defaultOwnerPhotoUrl;

    public DataInitializer(AdminUserRepository adminUserRepository,
                           CategoryRepository categoryRepository,
                           ProductRepository productRepository,
                           CompanySettingsRepository settingsRepository,
                           PasswordEncoder passwordEncoder) {
        this.adminUserRepository = adminUserRepository;
        this.categoryRepository = categoryRepository;
        this.productRepository = productRepository;
        this.settingsRepository = settingsRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public void run(String... args) {
        initAdminUser();
        initCompanySettings();
        initCatalogData();
    }

    private void initAdminUser() {
        if (!adminUserRepository.existsByUsername(defaultAdminUser)) {
            AdminUser admin = new AdminUser(
                    defaultAdminUser,
                    passwordEncoder.encode(defaultAdminPassword),
                    defaultAdminEmail,
                    "ROLE_ADMIN"
            );
            adminUserRepository.save(admin);
        }
    }

    private void initCompanySettings() {
        if (settingsRepository.count() == 0) {
            CompanySettings settings = new CompanySettings();
            settings.setBusinessName("VS Expert Manufacturers");
            settings.setBrandName("Wrap Expert");
            settings.setRegisteredAddress("Gwalior-474006, Madhya Pradesh, India");
            settings.setEmail("vsexpertmanufacturers@gmail.com");
            settings.setPhoneNumber("+91 99773 30952");
            settings.setWhatsappNumber("919977330952");
            settings.setGstNumber("23AABCV1234M1Z2");
            settings.setWorkingHours("Monday - Saturday: 9:00 AM - 7:00 PM (IST)");
            settings.setAboutSummary("VS Expert Manufacturers is a leading Indian manufacturer of commercial-grade food packaging materials under the registered trademark Wrap Expert. We specialize in high-tensile food-grade aluminium foils and certified OGR-coated butter papers engineered for hotels, restaurants, caterers, cloud kitchens, and bulk distributors across India.");
            settings.setOwnerName("Vijay Shankar Verma");
            settings.setOwnerPhotoUrl(defaultOwnerPhotoUrl);
            settingsRepository.save(settings);
        }
    }

    private void initCatalogData() {
        if (categoryRepository.count() > 0) {
            return;
        }

        // 1. Aluminium Foil Category
        Category foilCat = new Category(
                "Aluminium Foil",
                "aluminium-foil",
                "Heavy-duty food-grade aluminium foils engineered for commercial kitchens, high heat resistance, moisture retention, and verified zero-shortage metric lengths.",
                "Layers",
                1
        );
        foilCat = categoryRepository.save(foilCat);

        // 2. Butter Paper Category
        Category paperCat = new Category(
                "Butter Paper",
                "butter-paper",
                "100% organic cellulose butter and parchment wrapping papers featuring certified Oil & Grease Resistance (OGR) coatings for hygienic non-stick food wrapping.",
                "Scroll",
                2
        );
        paperCat = categoryRepository.save(paperCat);

        // Seed Product 1: 1 Kg Gross Heavy Duty Foil
        Product p1 = new Product();
        p1.setCategory(foilCat);
        p1.setName("1 Kg Gross Heavy Duty Aluminium Foil");
        p1.setSlug("1kg-gross-heavy-duty-foil");
        p1.setShortTagline("Heavy Duty Commercial Kitchen Roll with Built-in Metal Cutter");
        p1.setDescription("Engineered specifically for high-turnover commercial kitchens, hotel buffets, catering operations, and cloud kitchens. Delivers heavy-duty 18-micron thickness for robust tear resistance, superior heat retention, and mess-free oven baking. Packed in a reinforced blue honeycomb box with a built-in heavy metal cutter.");
        p1.setMaterialType("Food Grade Aluminium");
        p1.setGradeType("Extra Hygiene Food Grade");
        p1.setHasMetalCutter(true);
        p1.setFoodGrade(true);
        p1.setFeatured(true);
        p1.setDisplayOrder(1);

        ProductVariant v1 = new ProductVariant();
        v1.setVariantName("1 Kg Gross Commercial Roll");
        v1.setSku("WE-AF-1KG");
        v1.setRollLength("Commercial Roll Length");
        v1.setRollWidth("300 mm");
        v1.setThicknessMicrons("18 Microns");
        v1.setGrossWeight("1 Kg Gross");
        v1.setBoxPetiRolls("25 Rolls");
        v1.setBulkPackagingInfo("1 Box / Peti contains 25 heavy dispenser boxes. Stretch-wrapped for bulk logistics.");
        p1.addVariant(v1);

        for (int i = 1; i <= 10; i++) {
            p1.addImage(new ProductImage("/products/foil-1kg-gross/foil-1kg-gross-" + i + ".png", "1 Kg Gross Aluminium Foil " + i, i == 1, i));
        }
        productRepository.save(p1);

        // Seed Product 2: 72 Metres Guaranteed Aluminium Foil
        Product p2 = new Product();
        p2.setCategory(foilCat);
        p2.setName("72 Metres Guaranteed Aluminium Foil");
        p2.setSlug("72-meter-guaranteed-aluminium-foil");
        p2.setShortTagline("Full 72 Metres Guaranteed Length — Zero Shortage Heavy Duty Roll");
        p2.setDescription("The flagship commercial catering roll from Wrap Expert. Carries our strict Full Length Guaranteed pledge: verified 72 meters with zero metric shortage. Heavy-duty gauge (11-18 microns) ensures durability under high heat and freezing temperatures. Includes a precision built-in metal cutter.");
        p2.setMaterialType("Food Grade Aluminium");
        p2.setGradeType("Extra Hygiene Food Grade");
        p2.setHasMetalCutter(true);
        p2.setFoodGrade(true);
        p2.setFeatured(true);
        p2.setDisplayOrder(2);

        ProductVariant v2 = new ProductVariant();
        v2.setVariantName("72 Metres Guaranteed Full Roll");
        v2.setSku("WE-AF-72M-G");
        v2.setRollLength("72 Metres Guaranteed");
        v2.setRollWidth("300 mm");
        v2.setThicknessMicrons("11 Microns");
        v2.setGrossWeight("Heavy Duty Commercial Roll");
        v2.setBoxPetiRolls("25 Rolls");
        v2.setBulkPackagingInfo("1 Box / Peti contains 25 dispenser packs with metallic cutters.");
        p2.addVariant(v2);

        for (int i = 1; i <= 9; i++) {
            p2.addImage(new ProductImage("/products/foil-72m-guaranteed/foil-72m-guaranteed-" + i + ".png", "72 Metres Guaranteed Foil " + i, i == 1, i));
        }
        productRepository.save(p2);

        // Seed Product 3: 72 Number Premium Aluminium Foil
        Product p3 = new Product();
        p3.setCategory(foilCat);
        p3.setName("72 Number Premium Aluminium Foil");
        p3.setSlug("72-number-premium-aluminium-foil");
        p3.setShortTagline("40 Metres Guaranteed Length in Signature Red Honeycomb Box");
        p3.setDescription("Premium food grade packaging foil designed for hotels, restaurants, and quick-service food chains. Features certified 40 meters guaranteed length. Encased in an eye-catching red dispenser box with convenient cutter mechanism, keeping food fresh, hygienic, and hot.");
        p3.setMaterialType("Food Grade Aluminium");
        p3.setGradeType("Extra Hygiene Food Grade");
        p3.setHasMetalCutter(true);
        p3.setFoodGrade(true);
        p3.setFeatured(false);
        p3.setDisplayOrder(3);

        ProductVariant v3 = new ProductVariant();
        v3.setVariantName("40 Metres Guaranteed Roll");
        v3.setSku("WE-AF-72-PREM");
        v3.setRollLength("40 Metres Guaranteed");
        v3.setRollWidth("300 mm");
        v3.setThicknessMicrons("Premium Gauge");
        v3.setBoxPetiRolls("25 Rolls");
        v3.setBulkPackagingInfo("1 Box / Peti contains 25 rolls with built-in cutters.");
        p3.addVariant(v3);

        for (int i = 1; i <= 7; i++) {
            p3.addImage(new ProductImage("/products/foil-72-premium/foil-72-premium-" + i + ".png", "72 Number Premium Foil " + i, i == 1, i));
        }
        productRepository.save(p3);

        // Seed Product 4: 72 Metre Star Aluminium Foil
        Product p4 = new Product();
        p4.setCategory(foilCat);
        p4.setName("72 Metre Star Aluminium Foil");
        p4.setSlug("72-meter-star-aluminium-foil");
        p4.setShortTagline("11 Micron Precision Foil with Smooth, Clean Cutting Box");
        p4.setDescription("Food packaging foil roll crafted with 11 microns thickness and 300 mm roll width. Designed for smooth, tear-free roll dispensing with lift-to-open safety lock and integrated metal cutter. Food grade hygienic seal for all catering and culinary uses.");
        p4.setMaterialType("Food Grade Aluminium");
        p4.setGradeType("Extra Hygiene Food Grade");
        p4.setHasMetalCutter(true);
        p4.setFoodGrade(true);
        p4.setFeatured(false);
        p4.setDisplayOrder(4);

        ProductVariant v4 = new ProductVariant();
        v4.setVariantName("72 Metre* Heavy Duty Roll");
        v4.setSku("WE-AF-72-STAR");
        v4.setRollLength("72 Metre*");
        v4.setRollWidth("300 mm");
        v4.setThicknessMicrons("11 Microns");
        v4.setBoxPetiRolls("25 Rolls");
        v4.setBulkPackagingInfo("1 Box / Peti contains 25 rolls with built-in cutter.");
        p4.addVariant(v4);

        for (int i = 1; i <= 6; i++) {
            p4.addImage(new ProductImage("/products/foil-72m-star/foil-72m-star-" + i + ".png", "72 Metre Star Foil " + i, i == 1, i));
        }
        productRepository.save(p4);

        // Seed Product 5: 18 Metres Guaranteed Aluminium Foil
        Product p18m = new Product();
        p18m.setCategory(foilCat);
        p18m.setName("18 Metres Guaranteed Aluminium Foil");
        p18m.setSlug("18-meter-guaranteed-aluminium-foil");
        p18m.setShortTagline("11 Microns Heavy Duty Everyday Commercial Roll — 18 Metres Guaranteed");
        p18m.setDescription("Compact commercial & household aluminium foil roll delivering guaranteed 18 meters full length, 300 mm width, and 11 microns thickness. Hygienic food-grade protection for catering prep, cloud kitchens, and retail packs.");
        p18m.setMaterialType("Food Grade Aluminium");
        p18m.setGradeType("Extra Hygiene Food Grade");
        p18m.setHasMetalCutter(false);
        p18m.setFoodGrade(true);
        p18m.setFeatured(false);
        p18m.setDisplayOrder(5);

        ProductVariant v18m = new ProductVariant();
        v18m.setVariantName("18 Metres Guaranteed Roll");
        v18m.setSku("WE-AF-18M");
        v18m.setRollLength("18 Metres Guaranteed");
        v18m.setRollWidth("300 mm");
        v18m.setThicknessMicrons("11 Microns");
        v18m.setBoxPetiRolls("49 Rolls");
        v18m.setBulkPackagingInfo("1 Box / Peti contains 49 rolls.");
        p18m.addVariant(v18m);
        p18m.addImage(new ProductImage("/products/foil-18m-guaranteed/foil-18m-guaranteed-1.jpg", "18 Metres Guaranteed Aluminium Foil", true, 1));
        productRepository.save(p18m);

        // Seed Product 6: 9 Metres Guaranteed Aluminium Foil
        Product p5 = new Product();
        p5.setCategory(foilCat);
        p5.setName("9 Metres Guaranteed Aluminium Foil");
        p5.setSlug("9-meter-guaranteed-aluminium-foil");
        p5.setShortTagline("11 Microns Thick Foil Roll — 9 Metres Guaranteed");
        p5.setDescription("Compact pantry and QSR roll providing guaranteed 9 meters full length, 300 mm width, and 11 microns thickness. Safe for direct food packaging, reheating, and heat preservation. Supplied in retail and bulk distribution cartons.");
        p5.setMaterialType("Food Grade Aluminium");
        p5.setGradeType("Extra Hygiene Food Grade");
        p5.setHasMetalCutter(false);
        p5.setFoodGrade(true);
        p5.setFeatured(false);
        p5.setDisplayOrder(6);

        ProductVariant v5 = new ProductVariant();
        v5.setVariantName("9 Metres Guaranteed Roll");
        v5.setSku("WE-AF-9M");
        v5.setRollLength("9 Metres Guaranteed");
        v5.setRollWidth("300 mm");
        v5.setThicknessMicrons("11 Microns");
        v5.setBoxPetiRolls("49 Rolls");
        v5.setBulkPackagingInfo("1 Box / Peti contains 49 rolls.");
        p5.addVariant(v5);

        for (int i = 1; i <= 6; i++) {
            p5.addImage(new ProductImage("/products/foil-9m-guaranteed/foil-9m-guaranteed-" + i + ".png", "9 Metres Foil " + i, i == 1, i));
        }
        productRepository.save(p5);

        // Seed Product 6: 4 Metres Guaranteed Aluminium Foil
        Product p6 = new Product();
        p6.setCategory(foilCat);
        p6.setName("4 Metres Guaranteed Aluminium Foil");
        p6.setSlug("4-meter-guaranteed-aluminium-foil");
        p6.setShortTagline("High Temperature Resistant Foil with Built-in Cutter & Promo Banner");
        p6.setDescription("Withstands extreme cooking and baking heat, locks in moisture, and retains authentic aroma. 300 mm width and 10.5 microns gauge. Pink honeycomb dispenser packaging with +50% extra value promotional banner and built-in metal cutter.");
        p6.setMaterialType("Food Grade Aluminium");
        p6.setGradeType("Extra Hygiene Food Grade");
        p6.setHasMetalCutter(true);
        p6.setFoodGrade(true);
        p6.setFeatured(false);
        p6.setDisplayOrder(6);

        ProductVariant v6 = new ProductVariant();
        v6.setVariantName("4 Metres Roll");
        v6.setSku("WE-AF-4M");
        v6.setRollLength("4 Metres Guaranteed (+50% Promo)");
        v6.setRollWidth("300 mm");
        v6.setThicknessMicrons("11 Microns");
        v6.setBoxPetiRolls("64 Rolls");
        v6.setBulkPackagingInfo("1 Box / Peti contains 64 rolls for wholesale & retail supply.");
        p6.addVariant(v6);

        for (int i = 1; i <= 5; i++) {
            p6.addImage(new ProductImage("/products/foil-4m-guaranteed/foil-4m-guaranteed-" + i + ".png", "4 Metres Foil " + i, i == 1, i));
        }
        productRepository.save(p6);

        // Seed Product 7: 1 Kg Net Weight Butter Paper
        Product p7 = new Product();
        p7.setCategory(paperCat);
        p7.setName("1 Kg Net Weight Food Grade Butter Paper");
        p7.setSlug("1kg-net-weight-butter-paper");
        p7.setShortTagline("Exact 1.000 kg Net Weight Guaranteed — OGR Oil & Grease Resistant");
        p7.setDescription("Heavy commercial food wrapping butter paper with honest metric integrity: exactly 1.000 kg net weight guaranteed on the scale without shortage or carton exaggeration. Coated with specialized food-grade OGR (Oil & Grease Resistance) that prevents oil, gravies, and fats from seeping through. Printed with food-safe playful doodle artwork ('Tasty', 'Spice', burgers, sandwiches). Ideal for burger chains, shawarma outlets, cloud kitchens, and bakeries.");
        p7.setMaterialType("100% Organic Cellulose Parchment");
        p7.setGradeType("OGR Coated Food Grade");
        p7.setHasMetalCutter(false);
        p7.setFoodGrade(true);
        p7.setFeatured(true);
        p7.setDisplayOrder(7);

        ProductVariant v7 = new ProductVariant();
        v7.setVariantName("1 Kg Net Weight Commercial Roll");
        v7.setSku("WE-BP-1KG");
        v7.setRollLength("Continuous Heavy Commercial Roll");
        v7.setRollWidth("Standard Commercial Roll");
        v7.setThicknessMicrons("OGR Grease-Proof Coated");
        v7.setNetWeight("1.000 kg Net Weight (Guaranteed)");
        v7.setBoxPetiRolls("20 Rolls");
        v7.setBulkPackagingInfo("1 Box / Peti contains 20 rolls.");
        p7.addVariant(v7);

        for (int i = 1; i <= 7; i++) {
            p7.addImage(new ProductImage("/products/butter-paper-1kg/butter-paper-1kg-" + i + ".png", "1 Kg Net Weight Butter Paper " + i, i == 1, i));
        }
        productRepository.save(p7);

        // Seed Product 8: 500 Gram Net Weight Butter Paper
        Product p8 = new Product();
        p8.setCategory(paperCat);
        p8.setName("500 Gram Net Weight Food Grade Butter Paper");
        p8.setSlug("500-gram-food-grade-butter-paper");
        p8.setShortTagline("290 mm Width OGR Parchment Paper — Microwave & Oven Safe");
        p8.setDescription("Certified food-grade parchment butter paper manufactured directly by VS Expert Manufacturers in Gwalior (M.P.). Nominal width 290 mm, 500 grams net weight, standard MRP ₹375/-. 100% organic cellulose base with OGR grease barrier. Safe for direct food contact, microwave reheating, oven baking, and moisture retention.");
        p8.setMaterialType("100% Organic Cellulose Parchment");
        p8.setGradeType("OGR Coated Food Grade");
        p8.setHasMetalCutter(false);
        p8.setFoodGrade(true);
        p8.setFeatured(true);
        p8.setDisplayOrder(8);

        ProductVariant v8 = new ProductVariant();
        v8.setVariantName("500 Gram Commercial Pack");
        v8.setSku("WE-BP-500G");
        v8.setRollLength("Continuous Roll");
        v8.setRollWidth("290 mm");
        v8.setThicknessMicrons("OGR Grease-Proof Coated");
        v8.setNetWeight("500 Grams Net");
        v8.setMrp(BigDecimal.valueOf(375.00));
        v8.setBoxPetiRolls("32 Rolls");
        v8.setBulkPackagingInfo("1 Box / Peti contains 32 rolls. Stamped with Batch No. 077.");
        p8.addVariant(v8);

        for (int i = 1; i <= 7; i++) {
            p8.addImage(new ProductImage("/products/butter-paper-500g/butter-paper-500g-" + i + ".png", "500 Gram Butter Paper " + i, i == 1, i));
        }
        productRepository.save(p8);

        // Seed 25 Metres Guaranteed Butter Paper
        Product p25m = new Product();
        p25m.setCategory(paperCat);
        p25m.setName("25 Metres Guaranteed Butter Paper with Metal Cutter");
        p25m.setSlug("25-meter-guaranteed-butter-paper");
        p25m.setShortTagline("25 Metres Guaranteed OGR Parchment — 30 cm Width & Built-in Metal Cutter");
        p25m.setDescription("High-capacity commercial OGR butter & parchment wrapping paper roll carrying 25 meters guaranteed length, 30 cm (300 mm) width, and an integrated metal cutter box for fast kitchen dispensing.");
        p25m.setMaterialType("100% Organic Cellulose Parchment");
        p25m.setGradeType("OGR Coated Food Grade");
        p25m.setHasMetalCutter(true);
        p25m.setFoodGrade(true);
        p25m.setFeatured(true);
        p25m.setDisplayOrder(10);

        ProductVariant v25m = new ProductVariant();
        v25m.setVariantName("25 Metres Dispenser Roll");
        v25m.setSku("WE-BP-25M");
        v25m.setRollLength("25 Metres Guaranteed");
        v25m.setRollWidth("300 mm (30 cm)");
        v25m.setThicknessMicrons("OGR Parchment Coated");
        v25m.setBoxPetiRolls("45 Rolls");
        v25m.setBulkPackagingInfo("1 Box / Peti contains 45 rolls with metal cutter.");
        p25m.addVariant(v25m);
        p25m.addImage(new ProductImage("/products/butter-paper-25m/butter-paper-25m-1.jpg", "25 Metres Guaranteed Butter Paper", true, 1));
        productRepository.save(p25m);

        // Seed 9 Metres Guaranteed Butter Paper
        Product p9 = new Product();
        p9.setCategory(paperCat);
        p9.setName("9 Metres Guaranteed Butter Paper with Metal Cutter");
        p9.setSlug("9-meter-guaranteed-butter-paper");
        p9.setShortTagline("9 Metres Guaranteed Full Length with Built-in Metallic Cutter");
        p9.setDescription("Convenience food wrapping butter paper with guaranteed 9 meters full length and built-in metallic cutter inside the dispenser box. Non-stick surface suitable for wrapping rotis, paranthas, sandwiches, rolls, and burgers. Oven safe, microwave safe, and suitable for both hot and cold food applications.");
        p9.setMaterialType("100% Organic Cellulose");
        p9.setGradeType("Food Grade & Safe");
        p9.setHasMetalCutter(true);
        p9.setFoodGrade(true);
        p9.setFeatured(true);
        p9.setDisplayOrder(11);

        ProductVariant v9 = new ProductVariant();
        v9.setVariantName("9 Metres Dispenser Roll");
        v9.setSku("WE-BP-9M");
        v9.setRollLength("9 Metres Guaranteed");
        v9.setRollWidth("Standard Dispenser Width");
        v9.setThicknessMicrons("Non-Stick OGR Coating");
        v9.setBoxPetiRolls("50 Pcs / Rolls");
        v9.setBulkPackagingInfo("1 Box / Peti contains 50 pcs / dispenser rolls with metallic cutters.");
        p9.addVariant(v9);

        for (int i = 1; i <= 6; i++) {
            p9.addImage(new ProductImage("/products/butter-paper-9m/butter-paper-9m-" + i + ".png", "9 Metres Butter Paper " + i, i == 1, i));
        }
        productRepository.save(p9);
    }
}
