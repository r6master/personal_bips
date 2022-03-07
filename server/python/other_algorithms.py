import logging
import operator
import numpy as np
import math
from energy_calc import separate_bin_list
from energy_calc import pt_dist
from energy_calc import id_to_dict
from plot_print import print_output
from plot_print import plot_all_bins
from conversion_functions import get_bin_dlist
import copy


'''def toggle_pause(key):
    global is_paused
    is_paused = not is_paused'''


def bar_calc_energy(list1, list2):
    energy = 0
    for i in list1:
        for j in list2:
            energy += 1 / (np.square(i[1] - j[1]) + np.square(i[2] - j[2]))
    return energy


# logging.basicConfig(level=DEBUG)
def nearest_distance(bin_list, dlist_pts):
    optimization_completed = False
    history_list = []
    '''global is_paused
    is_paused = False
    listener = keyboard.Listener(on_press=toggle_pause)
    listener.start()'''
    while not optimization_completed:
        #if not is_paused:
        small_bin_list = separate_bin_list(bin_list, dlist_pts)[0]
        large_bin_list = separate_bin_list(bin_list, dlist_pts)[1]
        small_bin_name = small_bin_list[0]['alloc_bin']
        large_bin_name = large_bin_list[0]['alloc_bin']
        nearest_plist = []
        for dict1 in small_bin_list:
            nearest_dist = 10000
            for dict2 in small_bin_list:
                dist = pt_dist(dict1, dict2)
                if dist != 0 and dist < nearest_dist:
                    nearest_pt = dict1['id']
                    nearest_dist = dist
            nearest_plist.append([nearest_pt, nearest_dist, 0]) # 0 is currently not used
        nearest_plist.sort(key=lambda x: x[1])
        break_all_for = False
        for this_pt in nearest_plist:
            id_to_dict(this_pt[0], dlist_pts)['alloc_bin'] = large_bin_name
            small_bin_list.remove(id_to_dict(this_pt[0], dlist_pts))
            for dict1 in large_bin_list:
                nearest_dist = 10000
                for dict2 in small_bin_list:
                    dist = pt_dist(dict1, dict2)
                    if dist < nearest_dist:
                        nearest_dist = dist
                        nearest_pt = dict2['id']
                if (this_pt[1] < nearest_dist) and (nearest_dist != 10000):
                    new_pt = dict1['id']
                    #print('new_pt to become bin1:', new_pt, nearest_pt, nearest_dist)
                    break_all_for = True
                    break
            if break_all_for:
                # Leave this_pt in bin2. new_pt will be changed to bin1 later.
                break
            else:
                id_to_dict(this_pt[0], dlist_pts)['alloc_bin'] = small_bin_name
                small_bin_list.append(id_to_dict(this_pt[0], dlist_pts))
        if not break_all_for:
            optimization_completed = True
        else:
            id_to_dict(new_pt, dlist_pts)['alloc_bin'] = small_bin_name
        '''else:
            listener.stop()
            print_output(bin_list, dlist_pts)
            plot_all_bins(bin_list, dlist_pts, 1)
            print("\nHit 'e' to exit, and 'Enter' to continue ...")
            user_input = input()
            if user_input == 'e':
                break
            else:
                is_paused = not is_paused
                listener = keyboard.Listener(on_press=toggle_pause)
                listener.start()'''


def string_distance(bin_list, dlist):
    optimization_completed = False
    while not optimization_completed:
        # print('1. create nearest_plist')
        small_bin_list = separate_bin_list(bin_list, dlist)[0]
        ##print(f"small bin: {small_bin_list[0]['alloc_bin']}")
        large_bin_list = separate_bin_list(bin_list, dlist)[1]
        small_bin_name = small_bin_list[0]['alloc_bin']
        large_bin_name = large_bin_list[0]['alloc_bin']
        nearest_plist = []
        for dict1 in small_bin_list:
            nearest_dist = 10000
            for dict2 in small_bin_list:
                dist = pt_dist(dict1, dict2)
                if dist != 0 and dist < nearest_dist:
                    # print(dict1['id'], dict2['id'], dist)
                    nearest_pt = dict1['id']
                    nearest_dist = dist
            nearest_plist.append([nearest_pt, nearest_dist, 0])
        nearest_plist.sort(key=lambda x: x[1])
        ##print('nearest_plist result: ', len(nearest_plist), nearest_plist)
        break_all_for = False
        for this_pt in nearest_plist:
            # print('2.In this_pt loop. This_pt to become bin2', this_pt[0])
            ##print(f"consider: , {id_to_dict(this_pt[0], dlist)}")
            id_to_dict(this_pt[0], dlist)['alloc_bin'] = large_bin_name
            # append
            small_bin_list.remove(id_to_dict(this_pt[0], dlist))
            ##print(this_pt[0], id_to_dict(this_pt[0], dlist)['alloc_bin'])
            large_bin_list2 = list(
                filter(lambda u: u['string'] == id_to_dict(this_pt[0], dlist)['string'], large_bin_list))
            for dict1 in large_bin_list2:
                nearest_dist = 10000
                for dict2 in small_bin_list:
                    dist = pt_dist(dict1, dict2)
                    # print(this_pt[0], dict1['id'], dict2['id'], dist)
                    if dist < nearest_dist:
                        nearest_dist = dist
                        nearest_pt = dict2['id']
                if (this_pt[1] < nearest_dist) and (nearest_dist != 10000):
                    new_pt = dict1['id']
                    #_print('new_pt to become bin1:', new_pt, nearest_pt, nearest_dist)
                    break_all_for = True
                    break
            if break_all_for:
                # print('3.Break 2. for loop if break_for_all is True')
                # Leave this_pt in bin2. new_pt will be changed to bin1 later.
                break
            else:
                # print('4.set back this_pt's alloc_bin to small_bin, and append back in small_bin.')
                id_to_dict(this_pt[0], dlist)['alloc_bin'] = small_bin_name
                small_bin_list.append(id_to_dict(this_pt[0], dlist))
                # remove
                # print(this_pt, 'changed back to bin1', id_to_dict(this_pt[0], dlist)['alloc_bin'])
        if not break_all_for:
            # print('5.condition to complete')
            optimization_completed = True
        else:
            # print('6.Start while loop again, reflecting the changes made.')
            id_to_dict(new_pt, dlist)['alloc_bin'] = small_bin_name

def round_y(dlist):
   sort_y1 = []
   sort_y2 = []
   for i in dlist:
       sort_y1.append(round(i['xy_coord'][1]))
       sort_y2.append(math.ceil(i['xy_coord'][1]))
   sort_y1.sort()
   sort_y2.sort()
   if len(np.unique(sort_y1)) < len(np.unique(sort_y2)):
       for j in dlist:
           j['xy_coord'][1] = round(j['xy_coord'][1])
   elif len(np.unique(sort_y1)) > len(np.unique(sort_y2)):
       for j in dlist:
           j['xy_coord'][1] = float(round(0.5 + j['xy_coord'][1]))
   return dlist


def bar_type(bin_list, dlist):
    dlist = round_y(dlist)
    sort_list = []
    for i in dlist:
        sort_list.append([i['id'], i['xy_coord'][0], i['xy_coord'][1], i['alloc_bin']])
    sort_list = sorted(sort_list, key=operator.itemgetter(2, 1))
    #print('01. ', sort_list)

    bin_ratio = len(get_bin_dlist(bin_list[0], dlist)) / len(dlist)
    n = 0
    for i in sort_list:
        new_n = round((sort_list.index(i) + 1) * bin_ratio + 0.01)
        if new_n != n:
            id_to_dict(i[0], dlist)['alloc_bin'] = bin_list[0]
            i[3] = bin_list[0]
            n = new_n
        else:
            id_to_dict(i[0], dlist)['alloc_bin'] = bin_list[1]
            i[3] = bin_list[1]
    #print('bin1 ', len(list(filter(lambda x: x['alloc_bin'] == 'bin1', dlist))))
    #print('bin1 ', len(list(filter(lambda x: x[3] == 'bin1', sort_list))))

    y_list = []
    alloc_list = []
    for i in sort_list:
        y_list.append(i[2])
    y_list = sorted(list(set(y_list)))
    if bin_ratio == 1.0 / 2.0:
        for y in y_list:
            x_list = list(filter(lambda x: x[2] == y, sort_list))
            new_alloc_list = []
            for x in x_list:
                #print(list(filter(lambda u: u['xy_coord'] == [x[1], y], dlist))[0]['alloc_bin'])
                new_alloc_list.append(list(filter(lambda u: u['xy_coord'] == [x[1], y], dlist))[0]['alloc_bin'])
            #print(f"01. {y}, new_alloc_list: {new_alloc_list}")
            if new_alloc_list == alloc_list:
                #print('apply reverse')
                new_alloc_list.reverse()
                for x in x_list:
                    list(filter(lambda u: u['xy_coord'] == [x[1], y], dlist))[0]['alloc_bin'] = new_alloc_list[x_list.index(x)]
            alloc_list = new_alloc_list
    else:
        prev_x_list = []
        for y in y_list:
            prev_row_energy = 0
            this_x_list = list(filter(lambda x: x[2] == y, sort_list))
            alloc_list = []
            #print('y: ', y_list.index(y))
            #print('empty_alloc_list', alloc_list)
            #print('prev_x_list', prev_x_list)
            for i in this_x_list:
                alloc_list.append(i[3])
            #print('alloc_list', alloc_list)
            if y_list.index(y) == 0:
                prev_x_list = copy.deepcopy(this_x_list)
            else:
                for i in range(0, round(2 * (1/bin_ratio))):
                    #print('i: ', i)
                    shifted_alloc_list = copy.deepcopy(np.roll(alloc_list, i))
                    #print('alloc_list', alloc_list)
                    #print('s_all_list', shifted_alloc_list)
                    shifted_x_list = []
                    for x in this_x_list:
                        shifted_x_list.append([x[0], x[1], x[2], shifted_alloc_list[this_x_list.index(x)]])
                    #print(f"this_x_list   : {this_x_list}")
                    #print(f"shifted_x_list: {shifted_x_list}")
                    this_row_energy = bar_calc_energy(list(filter(lambda x: x[3]=='bin1', prev_x_list)), list(filter(lambda x: x[3]=='bin1', shifted_x_list)))
                    if prev_row_energy == 0 or this_row_energy <= prev_row_energy:
                        for x in this_x_list:
                            list(filter(lambda u: u['xy_coord'] == [x[1], y], dlist))[0]['alloc_bin'] = shifted_x_list[this_x_list.index(x)][3]
                        #print('bin values are updated')
                        prev_row_energy = this_row_energy
                        new_alloc_list = []
                        for x in shifted_x_list:
                            new_alloc_list.append(x[3])
                prev_x_list = copy.deepcopy(this_x_list)
                #print('before', prev_x_list)
                for x in prev_x_list:
                    x[3] = new_alloc_list[prev_x_list.index(x)]
                #print('final', prev_x_list)