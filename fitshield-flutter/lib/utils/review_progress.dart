import 'package:flutter/foundation.dart';

/// Tracks dish review progress; FAB listens via [ListenableBuilder].
class ReviewProgress extends ChangeNotifier {
  ReviewProgress(this.totalDishes);

  final int totalDishes;
  final Set<String> _reviewedIds = {};

  int get reviewedCount => _reviewedIds.length;

  double get progress =>
      totalDishes > 0 ? reviewedCount / totalDishes : 0;

  bool get allReviewed =>
      totalDishes > 0 && reviewedCount >= totalDishes;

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
