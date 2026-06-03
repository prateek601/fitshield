class SubscriptionPlan {
  const SubscriptionPlan({
    required this.planName,
    required this.price,
    required this.currency,
    required this.billingCycle,
    required this.validFrom,
    required this.validUntil,
    required this.priceFormatted,
  });

  final String planName;
  final int price;
  final String currency;
  final String billingCycle;
  final String validFrom;
  final String validUntil;
  final String priceFormatted;
}

class OnboardingContext {
  const OnboardingContext({
    required this.restaurantName,
    required this.ownerName,
    required this.subscription,
  });

  final String restaurantName;
  final String ownerName;
  final SubscriptionPlan subscription;
}

class MenuUploadResult {
  const MenuUploadResult({
    required this.success,
    required this.fileId,
    required this.fileName,
    required this.uploadedAt,
    required this.processingEndsAt,
  });

  final bool success;
  final String fileId;
  final String fileName;
  final String uploadedAt;
  final DateTime processingEndsAt;
}
