package com.example.bookmyshowbe.config;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.Instant;
import java.util.List;
import java.util.UUID;
@Service
public class TokenService {
private final Duration lifeTime =  Duration.ofMinutes(15);    //gives token lifetime
private final JwtEncoder encoder;                              // to encode the claims

    public TokenService(JwtEncoder encoder) {
        this.encoder = encoder;
    }
    public long expireInSeconds(){
        return lifeTime.getSeconds();

    }

    //step one get authorities and claims
    public String create(Authentication authentication){ //authentication object holds user data
       Instant now = Instant.now();
List<String> roles = authentication.getAuthorities().stream()
               .map(GrantedAuthority::getAuthority)
               .map(v->v.replaceFirst("^ROLE_",""))
               .toList();
//step 2 extract and create token of claims
        JwtClaimsSet claims = JwtClaimsSet.builder()
                .issuer("security")
                .issuedAt(now)
                .expiresAt(now.plus(lifeTime))
                .subject(authentication.getName())
                .id(UUID.randomUUID().toString())
                .claim("roles",roles)
                .build();

        return encoder.encode(JwtEncoderParameters.from(claims)).getTokenValue();
    }
}
