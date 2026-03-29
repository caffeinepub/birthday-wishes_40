import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Int "mo:core/Int";
import Text "mo:core/Text";
import Order "mo:core/Order";

actor {
  type Wish = {
    name : Text;
    message : Text;
    timestamp : Time.Time;
  };

  module Wish {
    public func compare(wish1 : Wish, wish2 : Wish) : Order.Order {
      Int.compare(wish2.timestamp, wish1.timestamp);
    };
  };

  let birthdayWishes = Map.empty<Text, Wish>();

  public shared ({ caller }) func addWish(name : Text, message : Text) : async () {
    let timestamp = Time.now();
    let wish : Wish = {
      name;
      message;
      timestamp;
    };
    birthdayWishes.add(name, wish);
  };

  public query ({ caller }) func getAllWishes() : async [Wish] {
    birthdayWishes.values().toArray().sort();
  };
};
