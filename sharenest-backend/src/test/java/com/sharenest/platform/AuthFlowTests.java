package com.sharenest.platform;

import com.sharenest.platform.service.UserService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.core.userdetails.UserDetails;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotNull;

@SpringBootTest
class AuthFlowTests {

    @Autowired
    private UserService userService;

    @Test
    void demoAccountShouldBeReadableWithMixedCaseEmail() throws Exception {
        UserDetails user = userService.loadUserByUsername("Admin@Sharenest.com");

        assertNotNull(user);
        assertEquals("admin@sharenest.com", user.getUsername());
    }
}
