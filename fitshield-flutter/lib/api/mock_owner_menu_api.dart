import '../data/mock_job_data.dart';
import '../models/dish_models.dart';
import '../utils/dish_equals.dart';

/// Mock owner menu API — mirrors `fitshield-react/src/api/mockOwnerMenu.js`.
class MockOwnerMenuApi {
  static OwnerMenuJob? _job;

  static OwnerMenuJob _getJob() {
    _job ??= OwnerMenuJob(
      jobId: MockJobData.jobId,
      restaurant: RestaurantInfo.fromJson(
        MockJobData.ownerMenuJson['restaurant'] as Map<String, dynamic>,
      ),
      status: MockJobData.ownerMenuJson['status'] as String,
      submittedAt: MockJobData.ownerMenuJson['submitted_at'] as String,
      dishes: MockJobData.dishesJson
          .map((d) => Dish.fromJson(d))
          .toList(),
      ownerStatus:
          MockJobData.ownerMenuJson['owner_status'] as String? ??
              'pending_owner_review',
    );
    return _job!;
  }

  static Future<OwnerMenuJob> fetchOwnerMenu() async {
    await Future<void>.delayed(const Duration(milliseconds: 800));
    return _cloneJob(_getJob());
  }

  static Future<Dish> patchDish(String dishId, Map<String, dynamic> updates) async {
    await Future<void>.delayed(const Duration(milliseconds: 600));
    final job = _getJob();
    final index = job.dishes.indexWhere((d) => d.dishId == dishId);
    if (index == -1) throw Exception('Dish not found');

    final current = job.dishes[index];
    final changed = dishFieldsChanged(current, updates);
    job.dishes[index] = current.copyWith(
      name: updates['name'] as String?,
      ingredients: updates['ingredients'] != null
          ? List<String>.from(updates['ingredients'] as List)
          : null,
      price: updates['price'] as int?,
      qty: updates['qty'] as int?,
      description: updates['description'] as String?,
      tags:
          updates['tags'] != null ? List<String>.from(updates['tags'] as List) : null,
      editedByOwner: changed ? true : current.editedByOwner,
    );
    return _cloneDish(job.dishes[index]);
  }

  static Future<OwnerMenuJob> submitMenu() async {
    await Future<void>.delayed(const Duration(milliseconds: 1500));
    final job = _getJob();
    job.ownerStatus = 'submitted_final';
    job.status = 'submitted_final';
    return _cloneJob(job);
  }

  static Dish _cloneDish(Dish d) => d.copyWith(
        ingredients: List.from(d.ingredients),
        tags: List.from(d.tags),
      );

  static OwnerMenuJob _cloneJob(OwnerMenuJob job) => OwnerMenuJob(
        jobId: job.jobId,
        restaurant: job.restaurant,
        status: job.status,
        submittedAt: job.submittedAt,
        dishes: job.dishes.map(_cloneDish).toList(),
        ownerStatus: job.ownerStatus,
      );
}
