import 'package:dio/dio.dart';
import 'package:flutter/foundation.dart';
import 'package:flutter_dotenv/flutter_dotenv.dart';
import 'package:portfolioapp/core/di/injection_container.dart';
import 'package:portfolioapp/data/datasource/local/localstorage.dart';
import 'package:portfolioapp/domain/api/auth_api.dart';
import 'package:google_sign_in/google_sign_in.dart';

class AuthApiImpl extends AuthApi {
  final GoogleSignIn googleSignIn = GoogleSignIn.instance;
  @override
  Future<bool> signInApi(String email, String password) async {
    try {
      Dio dio = Dio();
      final url = dotenv.get('BACKEND_URL');
      final response = await dio.post(
        '$url/auth/sign-in',
        data: {'email': email, 'password': password},
      );
      debugPrint('-------${response.data}');
      if (response.statusCode == 200) {
        final localstorage = s1<Localstorage>();
        await localstorage.saveToken(response.data);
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
  Future<bool> signUpApi(String name, String email, String password) async {
    try {
      Dio dio = Dio();
      final url = dotenv.get('BACKEND_URL');
      final response = await dio.post(
        '$url/auth/sign-up',
        data: {'name': name, 'email': email, 'password': password},
        options: Options(),
      );
      if (response.statusCode == 200) {
        return true;
      } else {
        return false;
      }
    } catch (e) {
      return false;
    }
  }

  @override
  Future<bool> googleSigninApi() async {
    try {
      final clientId = dotenv.get('CLIENT_ID');
      final serverclientId = dotenv.get('SERVER_ID');

      await googleSignIn.initialize(
        clientId: clientId,
        serverClientId: serverclientId,
      );
      final user = await googleSignIn.authenticate();
      Dio dio = Dio();
      String backendUrl = dotenv.get('BACKEND_URL');
      final response = await dio.post(
        '$backendUrl/auth/google-sign-in',
        data: {
          'name': user.displayName,
          'email': user.email,
          'googleId': user.id,
          'photoUrl': user.photoUrl,
          'idToken': user.authentication.idToken,
        },
      );
      debugPrint(response.toString());
      if (response.statusCode == 200) {
        final localstorage = s1<Localstorage>();
        print(response.data);
        await localstorage.saveToken(response.data);
        return true;
      } else {
        return false;
      }
    } catch (e) {
      return false;
    }
  }

  @override
  Future<void> googleSignoutApi() async {
    await googleSignIn.signOut();
  }
}
