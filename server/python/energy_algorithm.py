import numpy as np
import copy
import os
from conversion_functions import *
from energy_calc import set_r
from energy_calc import elist
from energy_calc import total_bin_energy
from energy_calc import pt_energy_for_this_bin
from plot_print import print_output
from plot_print import plot_all_bins


'''def toggle_pause(key):
    global is_paused
    is_paused = not is_paused'''


# exchange max_every_pt of small bin with man_energy_of_large_bin
def energy_based_on_one_bin(bin_list, dlist_pts, radius):
    r_result = set_r(dlist_pts, radius)
    swap_count = 0
    optimization_completed = False
    energy_check = 0
    '''global is_paused
    is_paused = False
    listener = keyboard.Listener(on_press=toggle_pause)
    listener.start()'''
    while not optimization_completed:
        #if not is_paused:
        small_bin_elist = []
        small_bin_list = get_bin_dlist(bin_list[0], dlist_pts)
        elist(small_bin_elist, small_bin_list, dlist_pts)
        large_bin_elist = []
        large_bin_list = get_bin_dlist(bin_list[1], dlist_pts)
        elist(large_bin_elist, large_bin_list, dlist_pts)
        small_bin_name = small_bin_list[0]['alloc_bin']
        large_bin_name = large_bin_list[0]['alloc_bin']
        prev_e_small_bin = total_bin_energy(small_bin_elist)
        #prev_e_large_bin = total_bin_energy(large_bin_elist)
        previous_total_energy = prev_e_small_bin# + prev_e_large_bin
        #_if (round(energy_check, 8) != round(previous_total_energy, 8)) and (swap_count != 0):
            #_print(f"CHECK energy calc: prev_energy: {round(energy_check, 8)}, current_energy: {round(previous_total_energy, 8)}, diff: {round(energy_check, 8) - round(previous_total_energy, 8)}")
        break_all_for = False
        for pt1 in small_bin_elist:
            dict1 = id_to_dict(pt1[0], dlist_pts)
            pt1_small_bin_energy = pt_energy_for_this_bin(pt1[0], bin_list[0], dlist_pts)
            #pt1_large_bin_energy = pt_energy_for_this_bin(pt1[0], bin_list[1], dlist_pts)
            id_to_dict(pt1[0], dlist_pts)['alloc_bin'] = large_bin_name
            for pt2 in large_bin_elist:
                dict2 = id_to_dict(pt2[0], dlist_pts)
                id_to_dict(pt2[0], dlist_pts)['alloc_bin'] = small_bin_name
                pt2_small_bin_energy = pt_energy_for_this_bin(pt2[0], bin_list[0], dlist_pts)
                #pt2_large_bin_energy = pt_energy_for_this_bin(pt2[0], bin_list[1], dlist_pts)
                total_energy = previous_total_energy + 2*(-pt1_small_bin_energy + pt2_small_bin_energy)# + 2*(-pt2_large_bin_energy + pt1_large_bin_energy)
                if total_energy < previous_total_energy:
                    #print(f"   {pt1[0]}, {pt2[0]}, prev_energy: {round(previous_total_energy, 5)}, total_energy: {round(total_energy, 5)}, diff: {round(previous_total_energy, 5) - round(total_energy, 5)}")
                    break_all_for = True
                    #_print(f"Swap {swap_count}: {dict1['id']} <-> {dict2['id']}, pt1.index: {small_bin_elist.index(pt1)}, pt1.list: {len(dict1['pt_list'])}, pt2.index: {large_bin_elist.index(pt2)}, pt2.list: {len(dict2['pt_list'])}")
                    previous_total_energy = total_energy
                    energy_check = previous_total_energy
                    swap_count += 1
                    break
                else:
                    id_to_dict(pt2[0], dlist_pts)['alloc_bin'] = large_bin_name
            if break_all_for:
                break
            else:
                id_to_dict(pt1[0], dlist_pts)['alloc_bin'] = small_bin_name
        if not break_all_for:
            optimization_completed = True
            break
        '''else:
            listener.stop()
            print_output(bin_list, dlist_pts)
            plot_all_bins(bin_list, dlist_pts, 1)
            #_print("\nHit 'e' to exit, and 'Enter' to continue ...")
            user_input = input()
            if user_input == 'e':
                break
            else:
                is_paused = not is_paused
                listener = keyboard.Listener(on_press=toggle_pause)
                listener.start()'''
    return r_result


def energy_based_on_two_bins(bin_list, dlist_pts, radius):
    r_result = set_r(dlist_pts, radius)
    swap_count = 0
    optimization_completed = False
    energy_check = 0
    '''global is_paused
    is_paused = False
    listener = keyboard.Listener(on_press=toggle_pause)
    listener.start()'''
    while not optimization_completed:
        #if not is_paused:
        small_bin_elist = []
        small_bin_list = get_bin_dlist(bin_list[0], dlist_pts)
        elist(small_bin_elist, small_bin_list, dlist_pts)
        large_bin_elist = []
        large_bin_list = get_bin_dlist(bin_list[1], dlist_pts)
        elist(large_bin_elist, large_bin_list, dlist_pts)
        small_bin_name = small_bin_list[0]['alloc_bin']
        large_bin_name = large_bin_list[0]['alloc_bin']
        prev_e_small_bin = total_bin_energy(small_bin_elist)
        prev_e_large_bin = total_bin_energy(large_bin_elist)
        previous_total_energy = prev_e_small_bin + prev_e_large_bin
        #_if (round(energy_check, 8) != round(previous_total_energy, 8)) and (swap_count != 0):
            #_print(f"CHECK energy calc: prev_energy: {round(energy_check, 8)}, current_energy: {round(previous_total_energy, 8)}, diff: {round(energy_check, 8) - round(previous_total_energy, 8)}")
        break_all_for = False
        for pt1 in small_bin_elist:
            dict1 = id_to_dict(pt1[0], dlist_pts)
            pt1_small_bin_energy = pt_energy_for_this_bin(pt1[0], bin_list[0], dlist_pts)
            pt1_large_bin_energy = pt_energy_for_this_bin(pt1[0], bin_list[1], dlist_pts)
            id_to_dict(pt1[0], dlist_pts)['alloc_bin'] = large_bin_name
            for pt2 in large_bin_elist:
                dict2 = id_to_dict(pt2[0], dlist_pts)
                id_to_dict(pt2[0], dlist_pts)['alloc_bin'] = small_bin_name
                pt2_small_bin_energy = pt_energy_for_this_bin(pt2[0], bin_list[0], dlist_pts)
                pt2_large_bin_energy = pt_energy_for_this_bin(pt2[0], bin_list[1], dlist_pts)
                total_energy = previous_total_energy + 2*(-pt1_small_bin_energy + pt2_small_bin_energy) + 2*(-pt2_large_bin_energy + pt1_large_bin_energy)
                if total_energy < previous_total_energy:
                    #print(f"   {pt1[0]}, {pt2[0]}, prev_energy: {round(previous_total_energy, 5)}, total_energy: {round(total_energy, 5)}, diff: {round(previous_total_energy, 5) - round(total_energy, 5)}")
                    break_all_for = True
                    #_print(f"Swap {swap_count}: {dict1['id']} <-> {dict2['id']}, pt1.index: {small_bin_elist.index(pt1)}, pt1.list: {len(dict1['pt_list'])}, pt2.index: {large_bin_elist.index(pt2)}, pt2.list: {len(dict2['pt_list'])}")
                    previous_total_energy = total_energy
                    energy_check = previous_total_energy
                    swap_count += 1
                    break
                else:
                    id_to_dict(pt2[0], dlist_pts)['alloc_bin'] = large_bin_name
            if break_all_for:
                break
            else:
                id_to_dict(pt1[0], dlist_pts)['alloc_bin'] = small_bin_name
        if not break_all_for:
            optimization_completed = True
            break
        '''else:
            listener.stop()
            ###print_output(bin_list, dlist_pts)
            ###plot_all_bins(bin_list, dlist_pts, 1)
            if input("\nHit 'e' to exit, and 'Enter' to continue ...: ") == 'e':
                break
            else:
                is_paused = not is_paused
                listener = keyboard.Listener(on_press=toggle_pause)
                listener.start()'''
    return r_result