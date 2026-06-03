class Nutrition {
  const Nutrition({
    required this.calories,
    required this.proteinG,
    required this.carbsG,
    required this.fatG,
  });

  final int calories;
  final int proteinG;
  final int carbsG;
  final int fatG;

  factory Nutrition.fromJson(Map<String, dynamic> json) => Nutrition(
        calories: json['calories'] as int? ?? 0,
        proteinG: json['protein_g'] as int? ?? 0,
        carbsG: json['carbs_g'] as int? ?? 0,
        fatG: json['fat_g'] as int? ?? 0,
      );

  Map<String, dynamic> toJson() => {
        'calories': calories,
        'protein_g': proteinG,
        'carbs_g': carbsG,
        'fat_g': fatG,
      };
}

class Dish {
  Dish({
    required this.dishId,
    required this.name,
    required this.ingredients,
    required this.price,
    required this.qty,
    required this.description,
    required this.nutrition,
    required this.tags,
    required this.ocrConfidence,
    this.editedByAdmin = false,
    this.editedByOwner = false,
  });

  final String dishId;
  String name;
  List<String> ingredients;
  int price;
  int qty;
  String description;
  final Nutrition nutrition;
  List<String> tags;
  final double ocrConfidence;
  bool editedByAdmin;
  bool editedByOwner;

  factory Dish.fromJson(Map<String, dynamic> json) => Dish(
        dishId: json['dish_id'] as String,
        name: json['name'] as String? ?? '',
        ingredients: List<String>.from(json['ingredients'] as List? ?? []),
        price: json['price'] as int? ?? 0,
        qty: json['qty'] as int? ?? 1,
        description: json['description'] as String? ?? '',
        nutrition: Nutrition.fromJson(
          json['nutrition'] as Map<String, dynamic>? ?? {},
        ),
        tags: List<String>.from(json['tags'] as List? ?? []),
        ocrConfidence: (json['ocr_confidence'] as num?)?.toDouble() ?? 0,
        editedByAdmin: json['edited_by_admin'] as bool? ?? false,
        editedByOwner: json['edited_by_owner'] as bool? ?? false,
      );

  Dish copyWith({
    String? name,
    List<String>? ingredients,
    int? price,
    int? qty,
    String? description,
    List<String>? tags,
    bool? editedByOwner,
  }) =>
      Dish(
        dishId: dishId,
        name: name ?? this.name,
        ingredients: ingredients ?? List.from(this.ingredients),
        price: price ?? this.price,
        qty: qty ?? this.qty,
        description: description ?? this.description,
        nutrition: nutrition,
        tags: tags ?? List.from(this.tags),
        ocrConfidence: ocrConfidence,
        editedByAdmin: editedByAdmin,
        editedByOwner: editedByOwner ?? this.editedByOwner,
      );
}

class RestaurantInfo {
  const RestaurantInfo({
    required this.name,
    required this.owner,
    required this.plan,
  });

  final String name;
  final String owner;
  final String plan;

  factory RestaurantInfo.fromJson(Map<String, dynamic> json) =>
      RestaurantInfo(
        name: json['name'] as String? ?? '',
        owner: json['owner'] as String? ?? '',
        plan: json['plan'] as String? ?? '',
      );
}

class OwnerMenuJob {
  OwnerMenuJob({
    required this.jobId,
    required this.restaurant,
    required this.status,
    required this.submittedAt,
    required this.dishes,
    this.ownerStatus = 'pending_owner_review',
  });

  final String jobId;
  final RestaurantInfo restaurant;
  String status;
  final String submittedAt;
  List<Dish> dishes;
  String ownerStatus;
}
