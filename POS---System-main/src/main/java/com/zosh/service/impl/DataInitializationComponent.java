package com.zosh.service.impl;

import com.zosh.domain.UserRole;
import com.zosh.modal.Branch;
import com.zosh.modal.User;
import com.zosh.repository.BranchRepository;
import com.zosh.repository.UserRepository;
import com.zosh.seed.HistoricalSeedService;
import com.zosh.seed.SeedScenarioConfig;
import com.zosh.seed.SeedVolume;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.data.domain.Sort;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataInitializationComponent implements CommandLineRunner {

    private final UserRepository userRepository;
    private final BranchRepository branchRepository;
    private final PasswordEncoder passwordEncoder;
    private final HistoricalSeedService historicalSeedService;

    private static final String SEED_CASHIER_EMAIL = "cashier@gmail.com";
    private static final String SEED_CASHIER_PASSWORD = "12345678";

    @Value("${app.seed-demo:false}")
    private boolean seedDemo;

    @Override
    public void run(String... args) {
        initializeAdminUser();
        if (seedDemo) {
            seedCompactDemoData();
        }
        initializeCashierUser();
    }

    private void seedCompactDemoData() {
        SeedScenarioConfig demoConfig = SeedScenarioConfig.builder()
                .volume(SeedVolume.SMALL)
                .days(14)
                .reset(false)
                .randomSeed(2026L)
                .includeShiftReports(true)
                .enabled(true)
                .storesCount(2)
                .branchesCount(3)
                .productsPerStore(5)
                .customersCount(6)
                .cashiersPerBranch(1)
                .targetOrders(8)
                .refundRate(0.125d)
                .scenarioKey("demo:compact-30:v1")
                .build();
        historicalSeedService.seedHistoricalData(demoConfig);
    }

    private void initializeAdminUser() {
        String adminUsername = "hawlaaevant@gmail.com";

        if (userRepository.findByEmail(adminUsername)==null) {
            User adminUser = new User();

            adminUser.setPassword(passwordEncoder.encode("12345678"));
            adminUser.setFullName("Harsh");
            adminUser.setEmail(adminUsername);
            adminUser.setRole(UserRole.ROLE_ADMIN);

            User admin=userRepository.save(adminUser);
        }
    }

    /**
     * Demo cashier account for local/testing. Requires at least one {@link Branch} (e.g. store onboarding
     * and branch creation). Skips if the email already exists or there are no branches.
     */
    private void initializeCashierUser() {
        if (userRepository.findByEmail(SEED_CASHIER_EMAIL) != null) {
            return;
        }
        if (branchRepository.count() == 0) {
            return;
        }
        var branches = branchRepository.findAll(Sort.by(Sort.Direction.ASC, "id"));
        Branch branch = branches.get(0);

        User cashier = new User();
        cashier.setPassword(passwordEncoder.encode(SEED_CASHIER_PASSWORD));
        cashier.setFullName("Demo Cashier");
        cashier.setEmail(SEED_CASHIER_EMAIL);
        cashier.setPhone("0000000000");
        cashier.setRole(UserRole.ROLE_BRANCH_CASHIER);
        cashier.setBranch(branch);
        if (branch.getStore() != null) {
            cashier.setStore(branch.getStore());
        }

        userRepository.save(cashier);
    }
}
