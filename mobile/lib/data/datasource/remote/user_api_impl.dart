import 'dart:io';

import 'package:dio/dio.dart';
import 'package:flutter_dotenv/flutter_dotenv.dart';
import 'package:portfolioapp/data/datasource/local/localstorage.dart';
import 'package:portfolioapp/data/models/about_model.dart';
import 'package:portfolioapp/data/models/about_user_model.dart';
import 'package:portfolioapp/data/models/alluser_model.dart';
import 'package:portfolioapp/data/models/brokerage_model.dart';
import 'package:portfolioapp/data/models/faq_model.dart';
import 'package:portfolioapp/data/models/sell_scrip_history_model.dart';
import 'package:portfolioapp/data/models/user_model.dart';
import 'package:portfolioapp/domain/api/user_api.dart';
import 'package:portfolioapp/core/di/injection_container.dart';
import 'package:portfolioapp/data/models/buy_scrip_history_model.dart';

class UserApiImpl extends UserApi {
  Dio dio = Dio();
  @override
  Future<UserModel> userDataApi() async {
    final localstorage = s1<Localstorage>();
    String? token = await localstorage.getToken();

    final response = await dio.get(
      '${dotenv.get('BACKEND_URL')}/user',
      options: Options(headers: {'Authorization': 'Bearer $token'}),
    );
    print(response.data);
    final userModel = UserModel.fromJson(response.data);
    return userModel;
  }

  @override
  Future<bool> deleteaUserApi(String suggestion, String datetime) async {
    final localstorage = s1<Localstorage>();
    String? token = await localstorage.getToken();
    try {
      final response = await dio.post(
        '${dotenv.get('BACKEND_URL')}/delete-user',
        data: {"suggestion": suggestion, "datetime": datetime},
        options: Options(headers: {'Authorization': 'Bearer $token'}),
      );
      if (response.statusCode == 200) {
        return true;
      } else {
        return false;
      }
    } catch (e) {
      print(e);
      return false;
    }
  }

  @override
  Future<bool> addUserApi(
    String name,
    int kitta,
    int buyprice,
    String buydatetime,
  ) async {
    final localstorage = s1<Localstorage>();
    String? token = await localstorage.getToken();
    try {
      final response = await dio.post(
        '${dotenv.get('BACKEND_URL')}/buy-scrip',
        options: Options(headers: {'Authorization': 'Bearer $token'}),
        data: {
          "name": name,
          "kitta": kitta,
          "buyprice": buyprice,
          "buydatetime": buydatetime,
        },
      );
      if (response.statusCode == 200) {
        return true;
      } else {
        return false;
      }
    } catch (e) {
      print(e);
      return false;
    }
  }

  @override
  Future<List<AlluserModel>> getallUserApi() async {
    final localstorage = s1<Localstorage>();
    String? token = await localstorage.getToken();

    final response = await dio.get(
      '${dotenv.get('BACKEND_URL')}/alluser',
      options: Options(headers: {'Authorization': 'Bearer $token'}),
    );
    print(response.data);
    return (response.data as List)
        .map((x) => AlluserModel.fromJson(x))
        .toList();
  }

  @override
  Future<bool> sellUserApi(
    String name,
    int kitta,
    int sellrice,
    String selldatetime,
  ) async {
    final localstorage = s1<Localstorage>();
    String? token = await localstorage.getToken();
    try {
      final response = await dio.post(
        '${dotenv.get('BACKEND_URL')}/sell-scrip',
        options: Options(headers: {'Authorization': 'Bearer $token'}),
        data: {
          "name": name,
          "kitta": kitta,
          "sellprice": sellrice,
          "selldatetime": selldatetime,
        },
      );
      if (response.statusCode == 200) {
        return true;
      } else {
        return false;
      }
    } catch (e) {
      print(e);
      return false;
    }
  }

  @override
  Future<bool> deletescrip(String scripname) async {
    final localstorage = s1<Localstorage>();
    String? token = await localstorage.getToken();
    try {
      final response = await dio.delete(
        '${dotenv.get('BACKEND_URL')}/delete-scrip',
        options: Options(headers: {'Authorization': 'Bearer $token'}),
        data: {"scripName": scripname},
      );
      if (response.statusCode == 200) {
        return true;
      } else {
        return false;
      }
    } catch (e) {
      print(e);
      return false;
    }
  }

  @override
  Future<List<BuyScripHistoryModel>> buyscripHistoryApi() async {
    final localstorage = s1<Localstorage>();
    String? token = await localstorage.getToken();
    try {
      final response = await dio.get(
        '${dotenv.get('BACKEND_URL')}/buy-scrip-history',
        options: Options(headers: {'Authorization': 'Bearer $token'}),
      );
      if (response.statusCode == 200) {
        print(response.data);
        return (response.data as List)
            .map((x) => BuyScripHistoryModel.fromJson(x))
            .toList();
      } else {
        throw Exception('failed with status code ${response.statusCode}');
      }
    } catch (e) {
      print(e);
      rethrow;
    }
  }

  @override
  Future<List<SellScripHistoryModel>> sellScripHistoryApi() async {
    final localstorage = s1<Localstorage>();
    String? token = await localstorage.getToken();
    try {
      final response = await dio.get(
        '${dotenv.get('BACKEND_URL')}/sell-scrip-history',
        options: Options(headers: {'Authorization': 'Bearer $token'}),
      );
      if (response.statusCode == 200) {
        print(response.data);
        return (response.data as List)
            .map((x) => SellScripHistoryModel.fromJson(x))
            .toList();
      } else {
        throw Exception('failed with status code ${response.statusCode}');
      }
    } catch (e) {
      print(e);
      rethrow;
    }
  }

  @override
  Future<List<FaqModel>> faqApi() async {
    final localstorage = s1<Localstorage>();
    String? token = await localstorage.getToken();
    try {
      final response = await dio.get(
        '${dotenv.get('BACKEND_URL')}/faq',
        options: Options(headers: {'Authorization': 'Bearer $token'}),
      );
      if (response.statusCode == 200) {
        print(response.data);
        return (response.data as List)
            .map((x) => FaqModel.fromJson(x))
            .toList();
      } else {
        throw Exception('failed with status code ${response.statusCode}');
      }
    } catch (e) {
      print(e);
      rethrow;
    }
  }

  @override
  Future<AboutUserModel> aboutUserApi() async {
    final localstorage = s1<Localstorage>();
    String? token = await localstorage.getToken();

    try {
      final response = await dio.get(
        '${dotenv.get('BACKEND_URL')}/about-user',
        options: Options(headers: {'Authorization': 'Bearer $token'}),
      );
      print(response.data);
      final aboutUserModel = AboutUserModel.fromJson(response.data);
      return aboutUserModel;
    } catch (e) {
      print(e.toString());
      rethrow;
    }
  }

  @override
  Future<BrokerageModel> brokerageApi() async {
    final localstorage = s1<Localstorage>();
    String? token = await localstorage.getToken();

    try {
      final response = await dio.get(
        '${dotenv.get('BACKEND_URL')}/brokerage',
        options: Options(headers: {'Authorization': 'Bearer $token'}),
      );
      print(response);
      final brokerageModel = BrokerageModel.fromJson(response.data);
      return brokerageModel;
    } catch (e) {
      print(e.toString());
      rethrow;
    }
  }

  @override
  Future<AboutModel> aboutAppApi() async {
    final localstorage = s1<Localstorage>();
    String? token = await localstorage.getToken();

    try {
      final response = await dio.get(
        '${dotenv.get('BACKEND_URL')}/about-app',
        options: Options(headers: {'Authorization': 'Bearer $token'}),
      );
      print(response);
      final aboutModel = AboutModel.fromJson(response.data);
      return aboutModel;
    } catch (e) {
      print(e.toString());
      rethrow;
    }
  }

  @override
  Future<bool> postUserDataApi(
    String phone,
    String address,
    String boid,
    String memberSince,
    File? image,
  ) async {
    final localstorage = s1<Localstorage>();
    String? token = await localstorage.getToken();
    try {
      FormData formData = FormData.fromMap({
        'phone': phone,
        'address': address,
        'boid': boid,
        'memberSince': memberSince,
        if (image != null) 'image': await MultipartFile.fromFile(image.path),
      });
      final response = await dio.post(
        '${dotenv.get('BACKEND_URL')}/post-user-data',
        data: formData,
        options: Options(headers: {'Authorization': 'Bearer $token'}),
      );
      print(response);
      if (response.statusCode == 200) {
        return true;
      } else {
        return false;
      }
    } catch (e) {
      print(e);
      return false;
    }
  }
}
