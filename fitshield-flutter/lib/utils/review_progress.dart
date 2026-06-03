import 'package:flutter/foundation.dart';

/// Single source of truth for which dishes were opened/reviewed.
class ReviewProgress extends ChangeNotifier {
  ReviewProgress(this.totalDishes);

  final int totalDishes;
  final Set<String> _reviewedIds = {};

  int get reviewedCount => _reviewedIds.length;

  double get progress =>
      totalDishes > 0 ? reviewedCount / totalDishes : 0;

  bool get allReviewed =>
      totalDishes > 0 && reviewedCount >= totalDishes;

  bool isReviewed(String dishId) => _reviewedIds.contains(dishId);

  void markReviewed(String dishId) {
    if (_reviewedIds.add(dishId)) {
      notifyListeners();
    }
  }

  void seedAll(Iterable<String> dishIds) {
    _reviewedIds
      ..clear()
      ..addAll(dishIds);
    notifyListeners();
  }
}
