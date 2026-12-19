package com.example.bookmyshowbe.Service;

import com.example.bookmyshowbe.config.TokenService;
import com.example.bookmyshowbe.dto.AuthResponse;
import com.example.bookmyshowbe.dto.CreateProfileRequest;
import com.example.bookmyshowbe.dto.LoginRequest;
import com.example.bookmyshowbe.dto.ProfileResponse;
import com.example.bookmyshowbe.entity.Customer;
import com.example.bookmyshowbe.entity.Role;
import com.example.bookmyshowbe.repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Locale;

@Service
public class ProfileService {
    private final CustomerRepository customerRepository;

    public ProfileService(CustomerRepository customerRepository) {
        this.customerRepository = customerRepository;
    }

    public ProfileResponse create(CreateProfileRequest request) {
        String email = request.email().trim().toLowerCase(Locale.ROOT);
        String phone = normalizePhone(request.phone());
        if (customerRepository.existsByEmail(email)) {
            throw new ProfileConflictException("An account already exists with this email");
        }

        if (customerRepository.existsByPhoneNo(phone)) {
            throw new ProfileConflictException("An account already exists with this phone number");
        }

        Customer customer = new Customer(request.name().trim(), email, phone);
        customer.setPassword(passwordEncoder.encode(request.password()));
        customer.setRole(Role.ROLE_USER);
        return ProfileResponse.from(customerRepository.save(customer));
    }

    public ProfileResponse login(String identifier) {
        String value = identifier == null ? "" : identifier.trim();
        String phone = value.replaceAll("\\D", "");
        Customer customer = value.contains("@")
                ? customerRepository.findByEmail(value.toLowerCase(Locale.ROOT)).orElse(null)
                : customerRepository.findByPhoneNo(phone).orElse(null);

        if (customer == null) {
            throw new ResourceNotFoundException("NO profile found for this phone number or email");
        }

        return ProfileResponse.from(customer);
    }

    public String normalizePhone(String phone) {
        String normalize = phone == null ? "" : phone.replaceAll("\\D", "");
        if (normalize.length() < 10 || normalize.length() > 15) {
            throw new IllegalArgumentException("Enter valid Phone number");
        }
        return normalize;
    }

    // ==================== NEW JWT SECURITY CODE ====================

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private TokenService tokenService;

    @Autowired
    private AuthenticationManager authenticationManager;

    public AuthResponse login(LoginRequest request) {
        String email = request.identifier().trim().toLowerCase(Locale.ROOT);

        // 1. Password verify karo (CustomUserDetailsService automatically call hoga)
        Authentication authentication = authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(email, request.password())
        );

        // 2. JWT Token generate karo
        String token = tokenService.create(authentication);

        // 3. Profile details fetch karke response bhejo (authentication.getName() mein email hai)
        Customer customer = customerRepository.findByEmail(authentication.getName())
                .orElseThrow(() -> new ResourceNotFoundException("Profile not found"));

        return new AuthResponse(token, tokenService.expireInSeconds(), ProfileResponse.from(customer));
    }
}
