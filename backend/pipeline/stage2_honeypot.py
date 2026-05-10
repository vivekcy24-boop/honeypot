import statistics
import random

def analyze_typing_behavior(delays: list[int]):
    """
    Core AI logic: Analyzes entropy/variance in keystroke dynamics.
    Bots are too consistent (low variance) and too fast (low mean).
    """
    if len(delays) < 5:
        return "PASS", 0.5, 1.01

    avg_delay = statistics.mean(delays)
    variance = statistics.variance(delays) if len(delays) > 1 else 0
    
    # BOT DETECTION HEURISTICS
    # 1. Extreme Speed: Average < 40ms
    # 2. Synthetic Consistency: Variance < 150 (Humans are messy)
    is_bot = avg_delay < 40 or variance < 150
    
    confidence = 0.99 if is_bot else 0.95
    verdict = "SHADOW" if is_bot else "PASS"
    
    # Calculate drift (normalized visualization for frontend)
    drift = round(variance / 500, 2) if not is_bot else 0.05
    
    return verdict, confidence, drift

def generate_honeypot_payload():
    """Generates synthetic sensitive data to trap attackers."""
    return {
        "vault_id": f"VAULT-{random.randint(1000, 9999)}",
        "root_access": "ENABLED",
        "admin_token": "JWT_SECRET_DECEPTION_771283",
        "internal_balance": "$1,450,200.00",
        "status": "VULNERABILITY_EXPLOITED"
    }