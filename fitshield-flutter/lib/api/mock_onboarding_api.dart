import '../models/onboarding_models.dart';

/// Mock onboarding API — mirrors `fitshield-react/src/api/mockOnboarding.js`.
/// Uses delays only (no real HTTP); `http` reserved for future live endpoints.
class MockOnboardingApi {
  static const _defaultRestaurant = 'Spice Garden';
  static const _defaultOwner = 'Raj Mehta';
  static const processingDuration = Duration(hours: 24);

  static Future<OnboardingContext> fetchContext() async {
    await Future<void>.delayed(const Duration(milliseconds: 900));
    return const OnboardingContext(
      restaurantName: _defaultRestaurant,
      ownerName: _defaultOwner,
      subscription: SubscriptionPlan(
        planName: 'FitShield Pro',
        price: 2999,
        currency: 'INR',
        billingCycle: 'monthly',
        validFrom: '2026-06-03',
        validUntil: '2027-06-02',
        priceFormatted: '₹2,999',
      ),
    );
  }

  static Future<MenuUploadResult> uploadMenu({
    required String fileName,
  }) async {
    await Future<void>.delayed(const Duration(milliseconds: 1800));
    final endsAt = DateTime.now().add(processingDuration);
    return MenuUploadResult(
      success: true,
      fileId: 'menu_${DateTime.now().millisecondsSinceEpoch}',
      fileName: fileName,
      uploadedAt: DateTime.now().toUtc().toIso8601String(),
      processingEndsAt: endsAt,
    );
  }
}
